-- 0368: ideas, the stage before a project.
--
-- Story: "build the concept of ideas, this is a pre stage to a project and should be less detailed, goals and
-- tasks dont exist, it should just be an idea with summary and detailed information fields. I want to move some
-- projects from projects on hold to just ideas. The ideas should have categories, like game, service etc for
-- type of software. This is to unclutter the project list." (James, 12 Dec 2026, task cf3734c1.)
--
--   ideas  one idea: its summary, its detailed information, the kind of software it is and who had it.
--          project_id names the project the idea is kept for: a project on hold moved to Ideas keeps its row,
--          its goals, its tasks and its history, and is only left off the lists of projects while its idea
--          waits. promoted_at says when the idea became a project again, or first became one; an idea with
--          no promoted_at is the one on the Ideas page.
--
-- The limits mirror src/lib/data/ideas/ideaRules.ts, and ideasMigration.test.ts holds them to the same values.
-- Your Business Today's staff read and write ideas; the people on a project can read the idea kept for it, so
-- their own lists leave the project off as well.
--
-- Adds only: one new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.ideas (
	id uuid primary key default gen_random_uuid(),
	summary text not null check (char_length(summary) between 1 and 200 and summary !~ '[\n\r]'),
	details text not null default '' check (char_length(details) <= 10000),
	category text not null check (category in ('game', 'service', 'app', 'website', 'portal', 'tool', 'other')),
	had_by uuid references auth.users (id) on delete set null,
	had_by_name text not null default '' check (char_length(had_by_name) <= 200),
	project_id uuid references public.projects (id) on delete set null,
	promoted_at timestamptz,
	created_at timestamptz not null default now()
);

create unique index if not exists ideas_one_for_a_project on public.ideas (project_id) where project_id is not null;
create index if not exists ideas_waiting on public.ideas (created_at desc) where promoted_at is null;

alter table public.ideas enable row level security;

drop policy if exists "staff and the people on its project read an idea" on public.ideas;
create policy "staff and the people on its project read an idea" on public.ideas
	for select using (public.is_project_manager() or (project_id is not null and public.can_reach_project(project_id)));

drop policy if exists "staff add ideas" on public.ideas;
create policy "staff add ideas" on public.ideas
	for insert with check (public.is_project_manager());

drop policy if exists "staff change ideas" on public.ideas;
create policy "staff change ideas" on public.ideas
	for update using (public.is_project_manager()) with check (public.is_project_manager());

drop policy if exists "staff delete ideas" on public.ideas;
create policy "staff delete ideas" on public.ideas
	for delete using (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
