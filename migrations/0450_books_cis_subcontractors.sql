-- 0450: each subcontractor's standing under the Construction Industry Scheme, kept beside the supplier register.
--
-- Story: "as a construction contractor in the Construction Industry Scheme keeping its books in YBT, I want a
-- subcontractor register, CIS deducted on labourer bills with each subcontractor's monthly statement, and the CIS300
-- for each tax month, so that the books do what Xero does for CIS today and can one day replace it". This chunk keeps
-- the register:
--
--   books_cis_subcontractors  one row for each supplier the contractor pays under CIS: its Unique Taxpayer Reference,
--                             the verification number HMRC gave, the deduction status HMRC gave (gross 0%, net 20%,
--                             unmatched 30%) and the day it was verified. Typed in by hand until verification with
--                             HMRC is built. A supplier with no row here has no status, so no CIS is taken for it.
--
-- The door (src/lib/server/books/cis/) checks every value; the statuses, patterns and limits mirror
-- src/lib/data/books/cis/cisRegistrationRules.ts. People with the books keep the table.
--
-- Adds only: one new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_cis_subcontractors (
	supplier_id uuid primary key references public.books_suppliers (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	unique_taxpayer_reference text not null check (unique_taxpayer_reference ~ '^[0-9]{10}$'),
	verification_number text not null default '' check (verification_number = '' or verification_number ~ '^V[0-9]{10}[A-Z]{0,2}$'),
	deduction_status text not null check (deduction_status in ('gross', 'net', 'unmatched')),
	verified_on date not null,
	kept_at timestamptz not null default now()
);

create index if not exists books_cis_subcontractors_by_organisation on public.books_cis_subcontractors (organisation_id);

alter table public.books_cis_subcontractors enable row level security;
drop policy if exists "people with books keep them" on public.books_cis_subcontractors;
create policy "people with books keep them" on public.books_cis_subcontractors for all
	using (public.can_use_organisation_module(organisation_id, 'books'))
	with check (public.can_use_organisation_module(organisation_id, 'books'));

commit;

notify pgrst, 'reload schema';
