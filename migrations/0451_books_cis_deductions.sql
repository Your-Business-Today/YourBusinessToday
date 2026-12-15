-- 0451: the CIS taken off each subcontractor's bill, on the labour only.
--
-- Story: "as a construction contractor in the Construction Industry Scheme keeping its books in YBT, I want a
-- subcontractor register, CIS deducted on labourer bills with each subcontractor's monthly statement, and the CIS300
-- for each tax month, so that the books do what Xero does for CIS today and can one day replace it". This chunk keeps
-- the deduction on each bill:
--
--   books_cis_deductions  one row for each bill (a cost in books_expenses) from a subcontractor with a CIS status:
--                         the labour and the materials it splits into, the status and rate it was taken at, and the
--                         deduction itself. It is kept while the bill is unpaid; when the bill is paid the payment
--                         posts the deduction to CIS owed to HMRC and pays the subcontractor the rest, and the day it
--                         was paid puts it in a tax month's statement and return.
--
-- The status and rate are kept as they stood, so a later change of status never rewrites a deduction already taken.
-- The door (src/lib/server/books/cis/) checks every value; the limits mirror src/lib/data/books/cis/cisDeductionRules.ts.
--
-- Adds only: one new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_cis_deductions (
	expense_id uuid primary key references public.books_expenses (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	supplier_id uuid not null references public.books_suppliers (id) on delete restrict,
	labour numeric(12, 2) not null check (labour >= 0),
	materials numeric(12, 2) not null check (materials >= 0),
	deduction_status text not null check (deduction_status in ('gross', 'net', 'unmatched')),
	deduction_rate numeric(4, 3) not null check (deduction_rate >= 0 and deduction_rate < 1),
	deduction numeric(12, 2) not null check (deduction >= 0 and deduction <= labour),
	kept_at timestamptz not null default now()
);

create index if not exists books_cis_deductions_by_supplier on public.books_cis_deductions (organisation_id, supplier_id);

alter table public.books_cis_deductions enable row level security;
drop policy if exists "people with books keep them" on public.books_cis_deductions;
create policy "people with books keep them" on public.books_cis_deductions for all
	using (public.can_use_organisation_module(organisation_id, 'books'))
	with check (public.can_use_organisation_module(organisation_id, 'books'));

commit;

notify pgrst, 'reload schema';
