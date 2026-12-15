-- 0462: a service goal names the workflow it delivers.
--
-- A goal raised from a client's confirmed workflow map links back to that version
-- (goals.workflow_map_version_id, 0213). A map now names its workflows (0461), so
-- the goal can say which of them it delivers:
--
--   goals.workflow_key   the key of the workflow, on the version the goal links to;
--                        null for every goal already raised and for any goal raised
--                        another way
--
-- Additive and safe to run twice. No goal already there is changed.

begin;

alter table public.goals
	add column if not exists workflow_key text;

do $$
begin
	if not exists (select 1 from pg_constraint where conname = 'goals_workflow_key_shape') then
		alter table public.goals
			add constraint goals_workflow_key_shape check (
				workflow_key is null
				or (char_length(workflow_key) between 1 and 80 and workflow_key ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
			);
	end if;
end;
$$;

commit;
