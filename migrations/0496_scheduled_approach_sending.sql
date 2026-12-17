-- 0496: a lined up approach email may wait for a day and time, and the hourly sending may keep to a daily pace.
--
-- Nigel, 16 Dec 2026 (task 0ad6694b, approved by YBT 17 Dec): "Outreach keeps going when Nigel is away, at a steady
-- pace that protects the sending address, without relying on someone being there each morning." A person, or their
-- Claude on their word, lines an email up with the day and time it may go; the hourly sending holds it until then.
-- A person may set a pace below the day's limit, such as 5 a day; the hourly sending never goes past it.
--
-- Adds only: two columns that start empty. No existing row changes. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.prospect_approaches add column if not exists send_on timestamptz;

alter table public.approach_sending add column if not exists daily_pace integer;

do $$
begin
	if not exists (select 1 from pg_constraint where conname = 'approach_sending_daily_pace_is_positive') then
		alter table public.approach_sending
			add constraint approach_sending_daily_pace_is_positive check (daily_pace is null or daily_pace > 0);
	end if;
end;
$$;

commit;

notify pgrst, 'reload schema';
