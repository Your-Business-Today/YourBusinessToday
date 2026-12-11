-- 0337: Deadlines joins the modules an administrator switches on for an
-- organisation, and each organisation keeps the dates Companies House holds
-- for its company.
--
-- The module column's check (0145, widened by 0202, 0264 and 0271) now
-- accepts 'deadlines'. No module row is written, so Deadlines starts off for
-- every organisation. The check is found by what it guards and put back under
-- one name, as 0264 and 0271 did, so the file is safe to run twice.
--
-- company_statutory_dates holds one row per organisation: the company number
-- the dates were read for, the next accounts and confirmation statement due,
-- the periods they are made up to, the last year end filed, whether Companies
-- House marks either overdue, when they were read and, when the last read
-- failed, why. Corporation Tax dates are worked from the year end by the site
-- and are not kept. The site reads them again each day.
--
-- That organisation's people read the row, once Deadlines is on, by the one
-- module rule. No policy lets the app write: the site writes through the
-- service role after its own check. Adds only: one new table, its rule and a
-- widened check. The foreign key to organisations takes a short lock on it,
-- so the lock timeout gives up in seconds rather than queue the live site.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

do $$
declare
	module_check record;
begin
	for module_check in
		select constraint_row.conname
		from pg_constraint constraint_row
		where constraint_row.conrelid = 'public.organisation_modules'::regclass
			and constraint_row.contype = 'c'
			and pg_get_constraintdef(constraint_row.oid) like '%module%'
	loop
		execute format('alter table public.organisation_modules drop constraint %I', module_check.conname);
	end loop;
end
$$;

alter table public.organisation_modules
	add constraint organisation_modules_module_check
	check (module in ('books', 'brand', 'business_brain', 'boardroom', 'sales', 'news', 'chat', 'deadlines'));

create table if not exists public.company_statutory_dates (
	organisation_id uuid primary key references public.organisations (id) on delete cascade,
	company_number text not null check (char_length(company_number) <= 30),
	accounts_next_due_on date,
	accounts_next_made_up_to date,
	last_accounts_made_up_to date,
	is_accounts_overdue boolean not null default false,
	confirmation_next_due_on date,
	confirmation_next_made_up_to date,
	is_confirmation_overdue boolean not null default false,
	read_at timestamptz not null default now(),
	read_refusal text not null default '' check (char_length(read_refusal) <= 300)
);

alter table public.company_statutory_dates enable row level security;

drop policy if exists "people read the company dates of their organisations" on public.company_statutory_dates;
create policy "people read the company dates of their organisations" on public.company_statutory_dates
	for select using (public.can_use_organisation_module(organisation_id, 'deadlines'));

commit;

notify pgrst, 'reload schema';
