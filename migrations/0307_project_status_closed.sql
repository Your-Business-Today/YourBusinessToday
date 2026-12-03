-- 0307: a project status Closed, apart from Complete.
--
-- Asked for by James, 3 Dec 2026 (task acbd143b): Jewel Bespoke Build's system is being shut down and its data
-- kept in YBT. Complete keeps its meaning, built and delivered; Closed is a system shut down whose service has
-- ended, kept on record and never worked or deployed. The check is put back from the newest migration that set
-- it (0037) with every status it held and Closed added, so no row already there changes or fails it, and running
-- this again changes nothing. project_status_changes keeps a move to Closed by its trigger (0292), as for any status.
--
-- Quick on the live site: it gives up in seconds rather than hold the site behind the table's lock.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

alter table public.projects drop constraint if exists projects_status_check;
alter table public.projects add constraint projects_status_check
	check (status in ('scoping', 'building', 'testing', 'maintenance', 'complete', 'closed', 'on_hold'));

commit;

notify pgrst, 'reload schema';
