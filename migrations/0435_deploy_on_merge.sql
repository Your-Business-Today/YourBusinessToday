-- 0435: a project may deploy on merge, beside or instead of its deploy window.
--
-- Work merges into a project's staging branch and deploys nothing until its
-- window or a press of Deploy now promotes staging to the default branch. A
-- project set to deploy on merge has the same promotion started by itself each
-- time a pull request merges into staging; while that promotion's pull request
-- is still open, a further merge is carried by it rather than opening another.
-- Such a run is kept on project_deploy_windows as started by a merge.
--
-- Off for every project: nothing here ticks it, so every project keeps its
-- window and Deploy now exactly as before until its owner ticks it.
--
-- Additive and safe to re-run: one column with a default, and the list of what
-- may start a run gains 'merge'; nothing already recorded is changed.

begin;

alter table public.projects
	add column if not exists deploys_on_merge boolean not null default false;

alter table public.project_deploy_windows
	drop constraint if exists project_deploy_windows_started_by_check;

alter table public.project_deploy_windows
	add constraint project_deploy_windows_started_by_check check (started_by in ('window', 'manual', 'merge'));

commit;

notify pgrst, 'reload schema';
