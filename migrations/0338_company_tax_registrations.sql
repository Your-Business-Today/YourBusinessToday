-- 0338: what each organisation's company is registered for, so the
-- Deadlines module can show its VAT, PAYE and CIS dates.
--
-- company_tax_registrations holds one row per organisation: how its VAT
-- periods run, how it pays HMRC what its payroll deducts, and whether it is a
-- CIS contractor, with who set them and when. No row means registered for
-- nothing. The choices mirror src/lib/data/companyDeadlines/taxRegistrations.ts,
-- which the site and the connector check before anything is written.
--
-- That organisation's people read the row, once Deadlines is on, by the one
-- module rule. No policy lets the app write: the site writes through the
-- service role after its own check. Adds only: one new table and its rule.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

create table if not exists public.company_tax_registrations (
	organisation_id uuid primary key references public.organisations (id) on delete cascade,
	vat_periods text not null default 'none'
		check (vat_periods in ('none', 'monthly', 'quarters_ending_march', 'quarters_ending_april', 'quarters_ending_may')),
	paye_payments text not null default 'none' check (paye_payments in ('none', 'monthly', 'quarterly')),
	is_cis_contractor boolean not null default false,
	updated_by uuid references auth.users (id) on delete set null,
	updated_at timestamptz not null default now()
);

alter table public.company_tax_registrations enable row level security;

drop policy if exists "people read the tax registrations of their organisations" on public.company_tax_registrations;
create policy "people read the tax registrations of their organisations" on public.company_tax_registrations
	for select using (public.can_use_organisation_module(organisation_id, 'deadlines'));

commit;

notify pgrst, 'reload schema';
