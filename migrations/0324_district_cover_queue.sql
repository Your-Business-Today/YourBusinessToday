-- 0324: the districts are covered in turn with nobody starting anything.
--
-- The cash_screens watcher now starts a district's read of accounts itself when
-- no screen is waiting: territory_districts.cover_asked_at is when someone last
-- asked for a district to be read next (Cover next, or Redo once it is covered),
-- and a district asked for goes before the rest. cash_screens.outcode names the
-- one district a screen the watcher started covers; a screen staff started over
-- a whole territory keeps it empty.
--
-- The outcode limit mirrors territory_districts.outcode (0322).
--
-- Adds only: two columns, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.territory_districts add column if not exists cover_asked_at timestamptz;

alter table public.cash_screens
	add column if not exists outcode text not null default '' check (outcode ~ '^([A-Z]{1,2}[0-9][A-Z0-9]?)?$');

create index if not exists cash_screens_unfinished_by_outcode on public.cash_screens (outcode) where finished_at is null;

commit;

notify pgrst, 'reload schema';
