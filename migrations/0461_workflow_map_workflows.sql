-- 0461: a workflow map names its workflows.
--
-- A map holds lines, stations, hand-overs and arrivals (0210, 0215). A workflow
-- is one named run of work through those stations: what starts it, what it ends
-- in, and the stations it passes in order. It is filed with the map, as part of
-- the same version, so a workflow can never name a station its map does not hold.
--
--   workflow_map_workflows                 one row per workflow of a version
--   file_workflow_map_with_workflows       files the version with file_workflow_map,
--                                          then its workflows, in one transaction
--
-- Read and written by the server only, so row level security is on with no
-- policy. Additive and safe to run twice. Nothing already filed is changed: a
-- version filed before this has no workflows.

begin;

create table if not exists public.workflow_map_workflows (
	id uuid primary key default gen_random_uuid(),
	version_id uuid not null references public.workflow_map_versions (id) on delete cascade,
	workflow_key text not null check (char_length(workflow_key) between 1 and 80 and workflow_key ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
	position integer not null check (position between 1 and 60),
	name text not null check (char_length(name) between 1 and 120),
	started_by text not null check (char_length(started_by) between 1 and 300),
	outcome text not null check (char_length(outcome) between 1 and 300),
	station_keys text[] not null check (
		cardinality(station_keys) between 1 and 60 and public.workflow_map_words_fit(station_keys, 80, '^[a-z0-9]+(-[a-z0-9]+)*$')
	),
	unique (version_id, workflow_key),
	unique (version_id, position)
);

alter table public.workflow_map_workflows enable row level security;

create or replace function public.file_workflow_map_with_workflows(target_organisation uuid, recorder uuid, map jsonb)
returns integer
language plpgsql
security definer
set search_path to 'public'
as $$
declare
	new_version_id uuid;
	new_version_number integer;
	stray_station text;
begin
	new_version_number := public.file_workflow_map(target_organisation, recorder, map);

	select id into new_version_id
	from public.workflow_map_versions
	where organisation_id = target_organisation and stage = (map ->> 'stage') and version_number = new_version_number;

	insert into public.workflow_map_workflows (version_id, workflow_key, position, name, started_by, outcome, station_keys)
	select
		new_version_id,
		given.workflow ->> 'key',
		given.position,
		given.workflow ->> 'name',
		given.workflow ->> 'startedBy',
		given.workflow ->> 'outcome',
		array(select jsonb_array_elements_text(given.workflow -> 'stationKeys'))
	from jsonb_array_elements(coalesce(map -> 'workflows', '[]'::jsonb)) with ordinality as given (workflow, position);

	select named.station_key into stray_station
	from public.workflow_map_workflows as workflow
	cross join lateral unnest(workflow.station_keys) as named (station_key)
	where workflow.version_id = new_version_id
		and not exists (
			select 1 from public.workflow_map_stations as station
			where station.version_id = new_version_id and station.station_key = named.station_key
		)
	limit 1;

	if stray_station is not null then
		raise exception 'A workflow names station %, which the map does not hold', stray_station;
	end if;

	return new_version_number;
end;
$$;

revoke execute on function public.file_workflow_map_with_workflows(uuid, uuid, jsonb) from public, anon, authenticated;

commit;
