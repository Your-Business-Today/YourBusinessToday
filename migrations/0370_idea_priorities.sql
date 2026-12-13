-- 0370: ideas ranked by priority, so the Ideas page opens on the next best idea.
--
-- James, 13 Dec 2026: "add priority ordering to ideas so i can go here and find the next best idea if i ever need
-- to and like it'll filter by games so next best game etc".
--
--   ideas.priority  where the idea stands among the ideas waiting, 1 the best. A new idea goes to the bottom;
--                   moving one up, down or to the top renumbers the waiting ideas from 1. The ideas already
--                   waiting are numbered in the order the page shows them today, the newest first.
--
-- Adds one column and fills it only where it is empty, so it is additive and safe to re-run.

begin;

set local lock_timeout = '5s';

alter table public.ideas add column if not exists priority integer check (priority >= 1);

update public.ideas as ideas
set priority = numbered.position
from (
	select id, row_number() over (order by created_at desc, id) as position
	from public.ideas
	where promoted_at is null
) as numbered
where ideas.id = numbered.id
	and ideas.priority is null;

create index if not exists ideas_waiting_by_priority on public.ideas (priority) where promoted_at is null;

commit;

notify pgrst, 'reload schema';
