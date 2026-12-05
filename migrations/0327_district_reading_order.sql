-- 0327: the districts are read in one kept order, the order the Territories page shows and staff set.
--
-- territory_districts.cover_position is the place a district holds in the reading order, 1 first; a district
-- with none yet (one of a territory just made) is read after those that have one. The places are filled in
-- the order the covering run would have taken them until now: a district asked for first, the latest asked
-- before the rest, then territory by territory in name order, each territory's districts in district order.
--
-- set_cover_order writes the whole order in one statement, so two people moving districts never leave it half
-- written. It runs as the caller, so the row security of territory_districts (0322) decides who may.
--
-- Adds only: one column and one function. Safe to re-run: places already set are left as they are.

begin;

set local lock_timeout = '10s';

alter table public.territory_districts add column if not exists cover_position integer check (cover_position >= 1);

with ordered as (
	select district.outcode,
		row_number() over (
			order by district.cover_asked_at desc nulls last,
				territory.name,
				substring(district.outcode from '^[A-Z]+'),
				substring(district.outcode from '[0-9]+')::integer,
				district.outcode
		) as place
	from public.territory_districts as district
	join public.patches as territory on territory.id = district.territory_id
)
update public.territory_districts as district
set cover_position = ordered.place
from ordered
where ordered.outcode = district.outcode
	and not exists (select 1 from public.territory_districts where cover_position is not null);

create or replace function public.set_cover_order(ordered_outcodes text[])
returns integer
language sql
as $$
	with placed as (
		update public.territory_districts as district
		set cover_position = asked.place
		from unnest(ordered_outcodes) with ordinality as asked (outcode, place)
		where district.outcode = asked.outcode
		returning district.outcode
	)
	select count(*)::integer from placed;
$$;

commit;

notify pgrst, 'reload schema';
