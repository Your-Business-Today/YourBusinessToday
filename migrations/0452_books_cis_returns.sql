-- 0452: the contractor's own CIS references, and each tax month's CIS300 return once it is marked filed.
--
-- Story: "as a construction contractor in the Construction Industry Scheme keeping its books in YBT, I want a
-- subcontractor register, CIS deducted on labourer bills with each subcontractor's monthly statement, and the CIS300
-- for each tax month, so that the books do what Xero does for CIS today and can one day replace it". This chunk keeps
-- the return:
--
--   books_cis_contractors  the organisation as a CIS contractor: its employer's PAYE reference, its Accounts Office
--                          reference and its Unique Taxpayer Reference, which the return and the statements carry.
--   books_cis_returns      a tax month's return once a person marks it filed with HMRC: the totals as they stood when
--                          it was filed, how many subcontractors it listed, who marked it and when. A filed month is
--                          locked: no bill with CIS taken is paid into it afterwards. The return is still worked out
--                          from the ledger for any month not filed; filing with HMRC itself is not built here.
--
-- The door (src/lib/server/books/cis/) checks every value; the patterns mirror src/lib/data/books/cis/cisReturnRules.ts.
--
-- Adds only: two new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_cis_contractors (
	organisation_id uuid primary key references public.organisations (id) on delete restrict,
	employer_reference text not null default '' check (employer_reference = '' or employer_reference ~ '^[0-9]{3}/[A-Z0-9]{1,10}$'),
	accounts_office_reference text not null default '' check (accounts_office_reference = '' or accounts_office_reference ~ '^[0-9]{3}P[A-Z][0-9]{7}[0-9X]$'),
	unique_taxpayer_reference text not null default '' check (unique_taxpayer_reference = '' or unique_taxpayer_reference ~ '^[0-9]{10}$'),
	kept_at timestamptz not null default now()
);

create table if not exists public.books_cis_returns (
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	tax_month text not null check (tax_month ~ '^[0-9]{4}-(0[1-9]|1[0-2])$'),
	subcontractor_count integer not null check (subcontractor_count >= 0),
	gross numeric(12, 2) not null check (gross >= 0),
	materials numeric(12, 2) not null check (materials >= 0),
	deduction numeric(12, 2) not null check (deduction >= 0),
	marked_filed_by uuid references auth.users (id) on delete set null,
	marked_filed_by_name text not null default '' check (char_length(marked_filed_by_name) <= 200),
	marked_filed_at timestamptz not null default now(),
	primary key (organisation_id, tax_month)
);

do $$
declare
	books_table text;
begin
	foreach books_table in array array['books_cis_contractors', 'books_cis_returns'] loop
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
