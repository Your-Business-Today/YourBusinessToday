-- 0342: each approval given, or hold put, on a bill in an organisation's books.
--
-- Story: "as a director, I want each unpaid bill approved or held by the person named for bills, so that nothing is
-- paid on one person's say". 0338 keeps who approves bills; 0341 keeps each bill's reference and due day. This keeps
-- each decision on one bill (a cost in books_expenses):
--
--   books_bill_decisions  one decision on one bill: approved, or held with the reason. The latest decision on a bill
--                         is in force, and an approval holds only for the bill as it stood (bill_fingerprint): change
--                         the bill and it waits again. A hold stands until the bill is approved.
--
-- Rows are never updated or deleted: each decision is kept with who made it, in which role and when. The door
-- (src/lib/server/books/payables/) checks the decider holds the role; the lists and limits mirror
-- src/lib/data/books/payables/billDecisions.ts. Anyone who reaches the organisation reads its rows and adds one as
-- themselves.
--
-- Adds only: one new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_bill_decisions (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	expense_id uuid not null references public.books_expenses (id) on delete cascade,
	decision text not null check (decision in ('approved', 'held')),
	reason text not null default '' check (char_length(reason) <= 1000),
	approver_role text not null check (approver_role in ('manager', 'director')),
	bill_fingerprint text not null check (char_length(bill_fingerprint) = 64),
	decided_by uuid references auth.users (id) on delete set null,
	decided_by_name text not null default '' check (char_length(decided_by_name) <= 200),
	decided_at timestamptz not null default now(),
	check (decision = 'approved' or char_length(reason) > 0)
);

create index if not exists books_bill_decisions_latest
	on public.books_bill_decisions (organisation_id, expense_id, decided_at desc);

alter table public.books_bill_decisions enable row level security;

drop policy if exists "people on an organisation read its bill decisions" on public.books_bill_decisions;
create policy "people on an organisation read its bill decisions" on public.books_bill_decisions
	for select using (public.can_reach_organisation(organisation_id));

drop policy if exists "people on an organisation record their own bill decisions" on public.books_bill_decisions;
create policy "people on an organisation record their own bill decisions" on public.books_bill_decisions
	for insert with check (public.can_reach_organisation(organisation_id) and decided_by = auth.uid());

commit;

notify pgrst, 'reload schema';
