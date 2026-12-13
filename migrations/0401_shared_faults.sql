-- 0401: a FIX on a product of a type is raised on every product of the type at once.
--
-- Story 94c33ed1, chunk adb5a395 (James, 13 Dec 2026): "rather than a bug in a live portal going to a template to
-- fix and distributed out it goes to each product straight away as a task to keep fixes inline".
--
--   tasks.shared_fault_id   the FIX the fault was first raised as. Every FIX raised for one fault in what a type
--                           shares, on each active product of the type, carries the same id, the first one's own
--                           included, so each names its siblings and where each stands. No foreign key: a task is
--                           never deleted once done, and a sibling deleted by mistake leaves the others standing.
--
-- Adds one column and its index, and changes no row. Safe to re-run.

begin;

set local lock_timeout = '5s';

alter table public.tasks add column if not exists shared_fault_id uuid;

create index if not exists tasks_by_shared_fault on public.tasks (shared_fault_id) where shared_fault_id is not null;

commit;

notify pgrst, 'reload schema';
