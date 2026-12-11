-- 0341: a register of each organisation's suppliers, and the bill details of each cost.
--
-- Story: "as the person who pays the bills, I want every bill due and overdue in one list, to approve or hold each
-- and pay them in a run, so that nothing is paid late, twice or without authority". This chunk keeps the bills:
--
--   books_suppliers  everyone an organisation buys from, once each by name (case ignored), in a group: suppliers,
--                    subcontractors, labour, staff or overheads, with an email for remittances.
--   books_bills      the bill behind one cost: the supplier's own reference, the day it falls due, and a link to the
--                    bill itself. One per cost.
--
-- A cost keeps its supplier by name (books_expenses.supplier), so every cost already in the books keeps its
-- supplier: each name its costs carry is copied onto the register here, in the group suppliers, and a cost recorded
-- later under a new name puts that name on the register as it is kept (books_expense_keeps_its_supplier).
--
-- Adds beside what is there and copies: two new tables, one trigger. No existing table, column or row is changed or
-- dropped. The limits mirror src/lib/data/books/suppliers/supplierRules.ts. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_suppliers (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	name text not null check (char_length(btrim(name)) > 0),
	supplier_group text not null default 'suppliers'
		check (supplier_group in ('suppliers', 'subcontractors', 'labour', 'staff', 'overheads')),
	email text not null default '' check (char_length(email) <= 320),
	created_at timestamptz not null default now(),
	unique (organisation_id, id)
);

create unique index if not exists books_suppliers_once_by_name on public.books_suppliers (organisation_id, lower(btrim(name)));

create table if not exists public.books_bills (
	expense_id uuid primary key references public.books_expenses (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	reference text not null default '' check (char_length(reference) <= 200),
	due_on date,
	file_url text not null default '' check (char_length(file_url) <= 2000 and (file_url = '' or file_url ~ '^https://')),
	kept_at timestamptz not null default now()
);

create index if not exists books_bills_by_due_day on public.books_bills (organisation_id, due_on);

do $$
declare
	books_table text;
begin
	foreach books_table in array array['books_suppliers', 'books_bills'] loop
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

insert into public.books_suppliers (organisation_id, name)
select distinct on (organisation_id, lower(btrim(supplier))) organisation_id, btrim(supplier)
from public.books_expenses
where char_length(btrim(supplier)) > 0
order by organisation_id, lower(btrim(supplier)), created_at
on conflict (organisation_id, lower(btrim(name))) do nothing;

create or replace function public.keep_expense_supplier_on_register()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
begin
	if char_length(btrim(new.supplier)) > 0 then
		insert into public.books_suppliers (organisation_id, name)
		values (new.organisation_id, btrim(new.supplier))
		on conflict (organisation_id, lower(btrim(name))) do nothing;
	end if;
	return new;
end;
$$;

drop trigger if exists books_expense_keeps_its_supplier on public.books_expenses;
create trigger books_expense_keeps_its_supplier
	after insert or update of supplier on public.books_expenses
	for each row execute function public.keep_expense_supplier_on_register();

commit;

notify pgrst, 'reload schema';
