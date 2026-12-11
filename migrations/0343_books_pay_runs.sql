-- 0343: pay runs drawn up from an organisation's approved bills.
--
-- Story: "as the person who pays the bills, I want every bill due and overdue in one list, to approve or hold each and
-- pay them in a run, so that nothing is paid late, twice or without authority". 0342 keeps each bill's approval; this
-- keeps the runs drawn up from the approved ones:
--
--   books_pay_runs       one run: the day it pays on, who drew it up and when, and where it stands: drawn up,
--                        withdrawn before it was approved, or approved (by a director, a later step of the story).
--   books_pay_run_bills  each bill in a run, with its payee and amount as they stood when the run was drawn up.
--
-- A bill is in at most one run that is drawn up or approved; the door (src/lib/server/books/payRuns/) checks that,
-- and the lists and limits mirror src/lib/data/books/payRuns/payRunRules.ts. People with the books keep both tables.
--
-- Adds only: two new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_pay_runs (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	pay_on date not null,
	status text not null default 'drawn_up' check (status in ('drawn_up', 'withdrawn', 'approved')),
	drawn_up_by uuid references auth.users (id) on delete set null,
	drawn_up_by_name text not null default '' check (char_length(drawn_up_by_name) <= 200),
	drawn_up_at timestamptz not null default now(),
	withdrawn_at timestamptz
);

create index if not exists books_pay_runs_by_day on public.books_pay_runs (organisation_id, pay_on desc);

create table if not exists public.books_pay_run_bills (
	pay_run_id uuid not null references public.books_pay_runs (id) on delete cascade,
	expense_id uuid not null references public.books_expenses (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	payee text not null check (char_length(payee) between 1 and 200),
	amount numeric(12, 2) not null check (amount > 0),
	primary key (pay_run_id, expense_id)
);

create index if not exists books_pay_run_bills_by_bill on public.books_pay_run_bills (organisation_id, expense_id);

do $$
declare
	books_table text;
begin
	foreach books_table in array array['books_pay_runs', 'books_pay_run_bills'] loop
		execute format('alter table public.%I enable row level security', books_table);
		execute format('drop policy if exists "people with books keep them" on public.%I', books_table);
		execute format(
			'create policy "people with books keep them" on public.%I for all '
			'using (public.can_use_organisation_module(organisation_id, %L)) '
			'with check (public.can_use_organisation_module(organisation_id, %L))',
			books_table, 'books', 'books'
		);
	end loop;
end;
$$;

commit;

notify pgrst, 'reload schema';
