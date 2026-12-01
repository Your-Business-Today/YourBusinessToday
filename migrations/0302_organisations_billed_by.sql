-- 0302: every organisation names the organisation that bills it.
--
-- Until now the code assumed Your Business Today bills every organisation, and
-- found its books by looking its name up (James, 1 Dec 2026, the billing
-- organisations plan). The link becomes a record:
--
--   organisations.billed_by_organisation_id   the organisation whose books
--                                             bill this one, or empty when
--                                             nobody bills it.
--
-- Your Business Today bills every organisation on the site but itself, as it
-- has done, so each is given it. An organisation added with no biller named is
-- billed by Your Business Today too, as a signed-up organisation is billed for
-- its subscription. Your Business Today is billed by nobody, and no organisation
-- bills itself. A biller that is deleted empties the link.
--
-- Additive and safe to re-run: the column is added only when it is not there,
-- only organisations with no biller are given one, and the check, function and
-- trigger replace themselves. Nothing is dropped, renamed or deleted.

begin;

alter table public.organisations
	add column if not exists billed_by_organisation_id uuid references public.organisations (id) on delete set null;

create index if not exists organisations_by_biller on public.organisations (billed_by_organisation_id);

do $$
begin
	if not exists (select 1 from pg_constraint where conname = 'organisations_never_bill_themselves') then
		alter table public.organisations
			add constraint organisations_never_bill_themselves check (billed_by_organisation_id is distinct from id);
	end if;
end;
$$;

update public.organisations
	set billed_by_organisation_id = public.your_business_today_organisation_id()
	where billed_by_organisation_id is null
		and id is distinct from public.your_business_today_organisation_id();

create or replace function public.bill_organisation_by_your_business_today_unless_named()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
	your_business_today uuid := public.your_business_today_organisation_id();
begin
	if new.billed_by_organisation_id is null and new.id is distinct from your_business_today then
		new.billed_by_organisation_id := your_business_today;
	end if;
	return new;
end;
$$;

drop trigger if exists organisations_billed_by_an_organisation on public.organisations;
create trigger organisations_billed_by_an_organisation
	before insert on public.organisations
	for each row execute function public.bill_organisation_by_your_business_today_unless_named();

commit;

notify pgrst, 'reload schema';
