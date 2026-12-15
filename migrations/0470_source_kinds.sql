-- 0470: every source says what kind it is.
--
-- What is kept about a business came from one of three kinds of place: what is
-- public (a website, Companies House), what a person told us and nothing has
-- checked, or the business's own systems, files and mail. The first terms hold
-- back only the last, so a lead's public and told knowledge can be kept before
-- they accept.
--
--   business_brain_sources.kind            the kind of a brain source
--   workflow_map_versions.source_kind      the kind a map version was drawn from
--   file_workflow_map_from_source          files a version with file_workflow_map_with_workflows
--                                          and its kind, in one transaction
--
-- Additive and safe to run twice. Everything already kept reads as the
-- business's own systems, the kind that is held, except a brain source that
-- says nowhere it can be read, which is what a person told a Claude: that is
-- marked told once, as the column is added, and never again.

begin;

do $$
begin
	if not exists (
		select 1 from information_schema.columns
		where table_schema = 'public' and table_name = 'business_brain_sources' and column_name = 'kind'
	) then
		alter table public.business_brain_sources
			add column kind text not null default 'own_systems' check (kind in ('public', 'told', 'own_systems'));
		update public.business_brain_sources set kind = 'told' where origin = '';
	end if;
end;
$$;

alter table public.workflow_map_versions
	add column if not exists source_kind text not null default 'own_systems' check (source_kind in ('public', 'told', 'own_systems'));

create or replace function public.file_workflow_map_from_source(target_organisation uuid, recorder uuid, map jsonb, kind_of_source text)
returns integer
language plpgsql
security definer
set search_path to 'public'
as $$
declare
	new_version_number integer;
begin
	new_version_number := public.file_workflow_map_with_workflows(target_organisation, recorder, map);

	update public.workflow_map_versions
	set source_kind = kind_of_source
	where organisation_id = target_organisation and stage = (map ->> 'stage') and version_number = new_version_number;

	return new_version_number;
end;
$$;

revoke execute on function public.file_workflow_map_from_source(uuid, uuid, jsonb, text) from public, anon, authenticated;

commit;
