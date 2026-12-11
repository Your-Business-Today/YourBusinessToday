-- 0346: the chase register, every chase of a late payer kept against the invoices it covers.
--
-- Story: "as a credit controller, I want aged debts, a chaser drafted for each late payer and a register of every
-- chase, so that money owed comes in without a spreadsheet". Three tables:
--
--   books_invoice_chases          one chase of one customer: the day, how (email, phone, letter, in person, other),
--                                 who chased and what was said, what the customer promised to pay and by when, and
--                                 the day to chase again.
--   books_invoice_chase_invoices  the invoices (books_invoices) each chase covers.
--   books_invoice_chase_holds     an invoice held off chase, with the reason, who held it and when; a hold is ended
--                                 by recording who released it and when, so every hold stays on the record.
--
-- The door (src/lib/server/books/chases/) checks every value; the lists and limits mirror
-- src/lib/data/books/chases/chaseRules.ts. People with the books keep all three tables.
--
-- Adds only: three new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_invoice_chases (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	customer_id uuid not null references public.books_customers (id) on delete cascade,
	chased_on date not null,
	method text not null check (method in ('email', 'phone', 'letter', 'in_person', 'other')),
	note text not null default '' check (char_length(note) <= 2000),
	promised_amount numeric(12, 2) check (promised_amount > 0),
	promised_on date,
	next_chase_on date,
	chased_by uuid references auth.users (id) on delete set null,
	chased_by_name text not null default '' check (char_length(chased_by_name) <= 200),
	recorded_at timestamptz not null default now()
);

create index if not exists books_invoice_chases_by_customer on public.books_invoice_chases (organisation_id, customer_id, chased_on desc);

create table if not exists public.books_invoice_chase_invoices (
	chase_id uuid not null references public.books_invoice_chases (id) on delete cascade,
	invoice_id uuid not null references public.books_invoices (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	primary key (chase_id, invoice_id)
);

create index if not exists books_invoice_chase_invoices_by_invoice on public.books_invoice_chase_invoices (invoice_id);

create table if not exists public.books_invoice_chase_holds (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	invoice_id uuid not null references public.books_invoices (id) on delete cascade,
	reason text not null check (char_length(reason) between 1 and 500),
	held_by uuid references auth.users (id) on delete set null,
	held_by_name text not null default '' check (char_length(held_by_name) <= 200),
	held_at timestamptz not null default now(),
	released_by uuid references auth.users (id) on delete set null,
	released_by_name text check (char_length(released_by_name) <= 200),
	released_at timestamptz
);

create unique index if not exists books_invoice_chase_holds_one_open on public.books_invoice_chase_holds (invoice_id) where released_at is null;

do $$
declare
	books_table text;
begin
	foreach books_table in array array['books_invoice_chases', 'books_invoice_chase_invoices', 'books_invoice_chase_holds'] loop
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
