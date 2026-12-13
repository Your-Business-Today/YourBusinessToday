-- 0369: a task whose work merged straight into the default branch has gone live once its merge's checks passed.
--
-- James, 13 Dec 2026: Your Boat Today, which has no staging branch, showed no deploys and no velocity after 59
-- merged tasks, because only a promotion set tasks.live_at. The code now sets it for a merge into the default
-- branch too; this fills it for the done tasks whose merge already went live, from that merge's own live_at.
--
-- Fills only an empty live_at, so it is additive and safe to re-run.

begin;

set local lock_timeout = '5s';

update public.tasks as tasks
set live_at = merges.first_live_at
from (
	select task_id, min(live_at) as first_live_at
	from public.task_merge_deploys
	where live_at is not null
	group by task_id
) as merges
where tasks.id = merges.task_id
	and tasks.status = 'done'
	and tasks.staged_at is null
	and tasks.live_at is null;

commit;
