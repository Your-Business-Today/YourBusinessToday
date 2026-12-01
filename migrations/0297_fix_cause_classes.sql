-- 0297: a FIX task carries the class of what caused it, from its project's own list.
--
-- Asked for by James, 1 Dec 2026 (task 43e7e0e2), from the root-cause review of the
-- Jewel PFP Portal: the owner sees which causes keep producing bugs, so a repeat is
-- redesigned rather than patched again.
--
--   project_cause_classes   one class of cause a project's bugs are sorted by: its
--                           name, unique on the project, and a sentence on what it
--                           covers, in the order it was added.
--   tasks.cause_class_id    the class a FIX task was put in, or none yet. A class
--                           that is taken off its project leaves its tasks unclassed.
--
-- The limits are stated once in src/lib/data/causeClass.ts, which the connector
-- checks every value against first; the checks here are the backstop. Only the
-- people who can reach the project see and add its classes, through
-- can_reach_project from 0052. One new table and one new column; no existing row
-- is changed. Additive and safe to re-run; the code that reads them stands
-- without them.

begin;

set local lock_timeout = '10s';

create table if not exists public.project_cause_classes (
	id uuid primary key default gen_random_uuid(),
	project_id uuid not null references public.projects (id) on delete cascade,
	name text not null check (char_length(name) between 1 and 60),
	description text not null default '' check (char_length(description) <= 500),
	created_at timestamptz not null default now(),
	unique (project_id, name)
);

create index if not exists project_cause_classes_by_project
	on public.project_cause_classes (project_id, created_at);

alter table public.project_cause_classes enable row level security;

drop policy if exists "people on a project see its cause classes" on public.project_cause_classes;
create policy "people on a project see its cause classes" on public.project_cause_classes
	for select using (public.can_reach_project(project_id));

drop policy if exists "people on a project add its cause classes" on public.project_cause_classes;
create policy "people on a project add its cause classes" on public.project_cause_classes
	for insert with check (public.can_reach_project(project_id));

alter table public.tasks
	add column if not exists cause_class_id uuid
	references public.project_cause_classes (id) on delete set null;

create index if not exists tasks_by_cause_class
	on public.tasks (cause_class_id) where cause_class_id is not null;

commit;

notify pgrst, 'reload schema';
