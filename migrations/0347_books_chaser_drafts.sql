-- 0347: chasers drafted for late payers, kept until a person sends or withdraws them.
--
-- Story: "as a credit controller, I want aged debts, a chaser drafted for each late payer and a register of every
-- chase, so that money owed comes in without a spreadsheet". A person's own Claude writes the chaser from the brief
-- the connector hands it (what the chase covers and the wording rules); YBT keeps the draft and sends it, in the
-- seller's name from the accounts mailbox, only when a person presses send. Sending keeps the chase on the register
-- (books_invoice_chases, 0346) and the draft points at it.
--
--   books_chaser_drafts          one chaser: the customer, where it goes, its subject and words, the day to chase
--                                again once sent, whether it is drafted, sent or withdrawn, who drafted and who sent.
--   books_chaser_draft_invoices  the invoices (books_invoices) each chaser covers.
--
-- The door (src/lib/server/books/chasers/) checks every value; the lists and limits mirror
-- src/lib/data/books/chasers/chaserRules.ts. People with the books keep both tables.
--
-- Adds only: two new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_chaser_drafts (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	customer_id uuid not null references public.books_customers (id) on delete cascade,
	send_to text not null check (char_length(send_to) between 3 and 254),
	subject text not null check (char_length(subject) between 1 and 200),
	body text not null check (char_length(body) between 1 and 10000),
	next_chase_on date,
	status text not null default 'drafted' check (status in ('drafted', 'sent', 'withdrawn')),
	drafted_by uuid references auth.users (id) on delete set null,
	drafted_by_name text not null default '' check (char_length(drafted_by_name) <= 200),
	drafted_at timestamptz not null default now(),
	settled_by uuid references auth.users (id) on delete set null,
	settled_by_name text check (char_length(settled_by_name) <= 200),
	settled_at timestamptz,
	chase_id uuid references public.books_invoice_chases (id) on delete set null
);

create index if not exists books_chaser_drafts_by_customer on public.books_chaser_drafts (organisation_id, customer_id, drafted_at desc);

create table if not exists public.books_chaser_draft_invoices (
	draft_id uuid not null references public.books_chaser_drafts (id) on delete cascade,
	invoice_id uuid not null references public.books_invoices (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	primary key (draft_id, invoice_id)
);

do $$
declare
	books_table text;
begin
	foreach books_table in array array['books_chaser_drafts', 'books_chaser_draft_invoices'] loop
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
