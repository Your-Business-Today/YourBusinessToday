-- 0338: who must approve each kind of record in an organisation's books.
--
-- Story: "as a director, I want to name the role that must approve each kind of record, so that nothing is issued
-- or paid on one person's say" (James, 8 Dec 2026: "Invoice approval system (forced user role approval)").
--
--   books_record_approvers  one choice of the role that approves invoices or bills: nobody, a manager or a
--                           director. Each change is a new row and the latest of a kind is in force. An
--                           organisation with no row needs no approval for that kind, so nothing changes until
--                           it chooses. A pay run always needs a director, in code, so it is never stored.
--
-- Rows are never updated or deleted, so the history is the record. The lists mirror
-- src/lib/data/books/approvers/recordApprovers.ts. Anyone who reaches the organisation reads its rows; a manager
-- of it (or staff) adds one, as themselves.
--
-- Adds only: one new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.books_record_approvers (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	record_kind text not null check (record_kind in ('invoice', 'bill')),
	approver_role text not null check (approver_role in ('nobody', 'manager', 'director')),
	set_by uuid references auth.users (id) on delete set null,
	set_at timestamptz not null default now()
);

create index if not exists books_record_approvers_latest
	on public.books_record_approvers (organisation_id, record_kind, set_at desc);

alter table public.books_record_approvers enable row level security;

drop policy if exists "people on an organisation read who approves its records" on public.books_record_approvers;
create policy "people on an organisation read who approves its records" on public.books_record_approvers
	for select using (public.can_reach_organisation(organisation_id));

drop policy if exists "managers choose who approves their organisation's records" on public.books_record_approvers;
create policy "managers choose who approves their organisation's records" on public.books_record_approvers
	for insert with check (public.can_manage_organisation(organisation_id) and set_by = auth.uid());

commit;

notify pgrst, 'reload schema';
