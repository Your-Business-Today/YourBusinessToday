-- 0340: each approval given, or sent back, on a record in an organisation's books.
--
-- Story: "as a director, I want to name the role that must approve each kind of record, so that nothing is issued
-- or paid on one person's say". 0338 keeps who approves each kind; this keeps each decision on one record:
--
--   books_approval_decisions  one decision on one invoice or billing schedule: approved, or sent back with the
--                             reason. The latest decision on a record is in force, and an approval holds only for
--                             the draft as it stood (draft_fingerprint): change the draft and it waits again.
--
-- Rows are never updated or deleted: each approval is kept with who gave it, in which role and when. The door
-- (src/lib/server/books/approvals/) checks the decider holds the role; the lists and limits mirror
-- src/lib/data/books/approvals/approvalDecisions.ts. Anyone who reaches the organisation reads its rows and adds
-- one as themselves.
--
-- Adds only: one new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_approval_decisions (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	record_kind text not null check (record_kind in ('invoice', 'billing_schedule')),
	record_id uuid not null,
	decision text not null check (decision in ('approved', 'sent_back')),
	reason text not null default '' check (char_length(reason) <= 1000),
	approver_role text not null check (approver_role in ('manager', 'director')),
	draft_fingerprint text not null check (char_length(draft_fingerprint) = 64),
	decided_by uuid references auth.users (id) on delete set null,
	decided_by_name text not null default '' check (char_length(decided_by_name) <= 200),
	decided_at timestamptz not null default now(),
	check (decision = 'approved' or char_length(reason) > 0)
);

create index if not exists books_approval_decisions_latest
	on public.books_approval_decisions (organisation_id, record_kind, record_id, decided_at desc);

alter table public.books_approval_decisions enable row level security;

drop policy if exists "people on an organisation read its approval decisions" on public.books_approval_decisions;
create policy "people on an organisation read its approval decisions" on public.books_approval_decisions
	for select using (public.can_reach_organisation(organisation_id));

drop policy if exists "people on an organisation record their own approval decisions" on public.books_approval_decisions;
create policy "people on an organisation record their own approval decisions" on public.books_approval_decisions
	for insert with check (public.can_reach_organisation(organisation_id) and decided_by = auth.uid());

commit;

notify pgrst, 'reload schema';
