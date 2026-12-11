-- 0345: supplier statements, filed line by line and matched to the bills in the books.
--
-- Story: "as the person who pays the bills, I want every bill due and overdue in one list, to approve or hold each and
-- pay them in a run, so that nothing is paid late, twice or without authority". A supplier's statement says what it
-- thinks it is owed; this keeps each statement and each of its lines, so it can be set against the bills we hold:
--
--   books_supplier_statements       one statement from one supplier on the register, as at its day, who filed it
--                                   and when.
--   books_supplier_statement_lines  each line of it: its day, whether it is an invoice, a credit or a payment, the
--                                   supplier's reference and the amount, and the bill (a cost in books_expenses) it is
--                                   matched to, if any. A credit matched to a bill is allocated to it.
--
-- The door (src/lib/server/books/statements/) checks every value; the lists and limits mirror
-- src/lib/data/books/statements/statementRules.ts. People with the books keep both tables.
--
-- Adds only: two new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_supplier_statements (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	supplier_id uuid not null references public.books_suppliers (id) on delete cascade,
	statement_on date not null,
	filed_by uuid references auth.users (id) on delete set null,
	filed_by_name text not null default '' check (char_length(filed_by_name) <= 200),
	filed_at timestamptz not null default now()
);

create index if not exists books_supplier_statements_by_supplier on public.books_supplier_statements (organisation_id, supplier_id, statement_on desc);

create table if not exists public.books_supplier_statement_lines (
	id uuid primary key default gen_random_uuid(),
	statement_id uuid not null references public.books_supplier_statements (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	line_on date not null,
	kind text not null check (kind in ('invoice', 'credit', 'payment')),
	reference text not null default '' check (char_length(reference) <= 200),
	amount numeric(12, 2) not null check (amount > 0),
	expense_id uuid references public.books_expenses (id) on delete set null,
	position integer not null default 0 check (position >= 0)
);

create index if not exists books_supplier_statement_lines_by_statement on public.books_supplier_statement_lines (statement_id, position);

do $$
declare
	books_table text;
begin
	foreach books_table in array array['books_supplier_statements', 'books_supplier_statement_lines'] loop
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
