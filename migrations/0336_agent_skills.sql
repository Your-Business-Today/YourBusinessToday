-- 0336: agent skills, the written prompts a Claude runs against one project, and the record each run leaves.
--
-- Story: "ybt should have a review at this level ... it records the last time it was run back into ybt, show
-- last run on a project ... to ensure its been reviewed frequently, there could be more in the future" (James,
-- 10 Dec 2026). The skills themselves are code (src/lib/server/agentSkills/agentSkills.ts); these two tables
-- hold what happens to them on a project:
--
--   agent_skill_runs      one run of a skill on a project: when, who, its one-line outcome, the report it
--                         made and whether it found something that needs attention. The latest row of a
--                         project and skill is its "last run".
--   agent_skill_cadences  how often a project expects a skill: each change is a new row and the latest is in
--                         force. A project with no row takes the skill's own starting cadence.
--
-- Rows are never updated or deleted, so the history is the record. skill_key is checked for shape only: the
-- door checks it against the registry, so a new skill needs no migration. The limits mirror
-- src/lib/data/agentSkills/agentSkillRunRules.ts and agentSkillCadence.ts; agentSkillMigration.test.ts holds
-- them to the same values. Staff who can reach the project read and write; nobody else sees a row.
--
-- Adds only: two new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.agent_skill_runs (
	id uuid primary key default gen_random_uuid(),
	project_id uuid not null references public.projects (id) on delete cascade,
	skill_key text not null check (skill_key ~ '^[a-z][a-z0-9_]{1,39}$'),
	outcome text not null check (char_length(outcome) between 1 and 280 and outcome !~ '[\n\r]'),
	report_url text not null default '' check (char_length(report_url) <= 2000 and (report_url = '' or report_url ~ '^https://')),
	needs_attention boolean not null default false,
	run_by uuid references auth.users (id) on delete set null,
	run_by_name text not null default '' check (char_length(run_by_name) <= 200),
	run_at timestamptz not null default now()
);

create index if not exists agent_skill_runs_latest on public.agent_skill_runs (project_id, skill_key, run_at desc);

alter table public.agent_skill_runs enable row level security;

drop policy if exists "staff on a project read its agent skill runs" on public.agent_skill_runs;
create policy "staff on a project read its agent skill runs" on public.agent_skill_runs
	for select using (public.is_project_manager() and public.can_reach_project(project_id));

drop policy if exists "staff on a project record its agent skill runs" on public.agent_skill_runs;
create policy "staff on a project record its agent skill runs" on public.agent_skill_runs
	for insert with check (public.is_project_manager() and public.can_reach_project(project_id) and run_by = auth.uid());

create table if not exists public.agent_skill_cadences (
	id uuid primary key default gen_random_uuid(),
	project_id uuid not null references public.projects (id) on delete cascade,
	skill_key text not null check (skill_key ~ '^[a-z][a-z0-9_]{1,39}$'),
	cadence text not null check (cadence in ('weekly', 'monthly', 'quarterly', 'off')),
	set_by uuid references auth.users (id) on delete set null,
	set_by_name text not null default '' check (char_length(set_by_name) <= 200),
	set_at timestamptz not null default now()
);

create index if not exists agent_skill_cadences_latest on public.agent_skill_cadences (project_id, skill_key, set_at desc);

alter table public.agent_skill_cadences enable row level security;

drop policy if exists "staff on a project read its agent skill cadences" on public.agent_skill_cadences;
create policy "staff on a project read its agent skill cadences" on public.agent_skill_cadences
	for select using (public.is_project_manager() and public.can_reach_project(project_id));

drop policy if exists "staff on a project set its agent skill cadences" on public.agent_skill_cadences;
create policy "staff on a project set its agent skill cadences" on public.agent_skill_cadences
	for insert with check (public.is_project_manager() and public.can_reach_project(project_id) and set_by = auth.uid());

commit;

notify pgrst, 'reload schema';
