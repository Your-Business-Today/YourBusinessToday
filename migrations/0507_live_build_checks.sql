-- 0507: what was seen of a build on the live site, once for each time its task went live.
--
-- Story of task 673b4ebe: a project's own machine looks at each build that went live and says what it saw on screen.
-- A task that is live and has no row here for that going live is still to be seen; a failed line raises one FIX.
--
--   live_build_checks   one row per task and going live: each line looked at with its outcome and what was seen,
--                       and the FIX raised when a line failed.
--
-- Read and written only by the service role, behind the project's own key: no policy opens it to a signed-in person,
-- who reads the result as a message on the task.
--
-- A deleted task's record (keep_record_of_deleted_task) does not copy this table: every check's lines are already on
-- the task as a message, which the record keeps.
--
-- Adds only: one table. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.live_build_checks (
	id uuid primary key default gen_random_uuid(),
	task_id uuid not null references public.tasks (id) on delete cascade,
	live_at timestamptz not null,
	lines jsonb not null check (jsonb_typeof(lines) = 'array' and jsonb_array_length(lines) between 1 and 30),
	fix_task_id uuid references public.tasks (id) on delete set null,
	checked_at timestamptz not null default now(),
	unique (task_id, live_at)
);

alter table public.live_build_checks enable row level security;

commit;

notify pgrst, 'reload schema';
