-- 0490: what a lead that never goes ahead has given us is deleted, by a person's press, with a certificate.
--
-- Chunk A3 of the brain and workflows plan (task c008a282), carrying out "If you do not go ahead" in the first
-- terms (v1.0): a lead says No by declining its quote or by telling us; 60 days after it first sees its roadmap
-- (0480) with no choice counts as a No; either way what we read and built is deleted within 30 days, with a
-- certificate of deletion. A lead organisation whose first terms were never accepted is cleared 90 days after it
-- opened, the same way. Jeremy and Nigel agreed the 60 and 30 days, with a person pressing Delete.
--
--   lead_refusals            a lead's No told to us rather than pressed, as staff record it: one per lead
--   lead_data_deletions      the record of a lead's material deleted: which route, when it was due, what went,
--                            the certificate, who pressed Delete. It outlives what it records, so it names the
--                            client and organisation by id with no foreign key, as client_deletions does (0149).
--   lead_material_counts     what a lead holds, counted, for the drafted certificate a person reads first
--   clear_lead_material      deletes it all in one transaction and keeps the record; refuses an organisation
--                            that is not this lead's, one with a project, or one holding anything kept by a
--                            restricting key (books, a boardroom, staff), which a lead's material never is
--
-- Nothing here runs by itself: the site calls clear_lead_material only when a person presses Delete. Only the
-- server reads and writes these, so row level security is on with no policy, and the functions are the service's.
-- Additive and safe to run twice.

begin;

set local lock_timeout = '10s';

create table if not exists public.lead_refusals (
	client_id uuid primary key references public.clients (id) on delete cascade,
	told_on date not null,
	how_told text not null check (char_length(how_told) between 1 and 500),
	recorded_by uuid references auth.users (id) on delete set null,
	recorded_at timestamptz not null default now()
);

alter table public.lead_refusals enable row level security;

create table if not exists public.lead_data_deletions (
	id uuid primary key default gen_random_uuid(),
	client_id uuid not null unique,
	client_name text not null check (char_length(client_name) between 1 and 200),
	cleared_organisation_id uuid,
	route text not null check (route in ('quote_declined', 'told_us_no', 'no_choice_in_60_days', 'first_terms_never_accepted')),
	decided_on date not null,
	delete_by date not null,
	cleared jsonb not null check (jsonb_typeof(cleared) = 'object'),
	certificate text not null check (char_length(certificate) between 1 and 8000),
	deleted_by uuid references auth.users (id) on delete set null,
	deleted_at timestamptz not null default now()
);

create index if not exists lead_data_deletions_by_day on public.lead_data_deletions (deleted_at desc);

alter table public.lead_data_deletions enable row level security;

create or replace function public.lead_material_counts(p_client_id uuid, p_organisation_id uuid)
returns jsonb
language sql
stable
set search_path = public
as $$
	select jsonb_build_object(
		'brainPages', (select count(*) from business_brain_pages where organisation_id = p_organisation_id),
		'brainFiles', (select count(*) from business_brain_files where organisation_id = p_organisation_id),
		'brainSources', (select count(*) from business_brain_sources where organisation_id = p_organisation_id),
		'workflowMaps', (select count(*) from workflow_map_versions where organisation_id = p_organisation_id),
		'domainVersions', (select count(*) from company_context_versions where organisation_id = p_organisation_id),
		'connectors', (select count(*) from organisation_connectors where organisation_id = p_organisation_id),
		'documents', (select count(*) from project_documents where organisation_id = p_organisation_id),
		'chatMessages', (select count(*) from chat_messages where organisation_id = p_organisation_id),
		'exports', (select count(*) from organisation_data_exports where organisation_id = p_organisation_id),
		'members', (select count(*) from organisation_members where organisation_id = p_organisation_id),
		'preOnboardingAnswers', (
			select count(*) from pre_onboarding_invitations
			where client_id = p_client_id and answers <> '{}'::jsonb
		)
	);
$$;

create or replace function public.clear_lead_material(
	p_client_id uuid,
	p_organisation_id uuid,
	p_route text,
	p_decided_on date,
	p_delete_by date,
	p_certificate text,
	p_deleted_by uuid
)
returns uuid
language plpgsql
set search_path = public
as $$
declare
	v_client_name text;
	v_cleared jsonb;
	v_deletion_id uuid;
begin
	select name into v_client_name from clients where id = p_client_id;
	if v_client_name is null then
		raise exception 'lead_not_found' using errcode = 'P0002';
	end if;
	if p_organisation_id is not null then
		if not exists (select 1 from organisations where id = p_organisation_id and client_id = p_client_id) then
			raise exception 'organisation_not_this_leads' using errcode = 'P0001';
		end if;
		if exists (select 1 from projects where organisation_id = p_organisation_id) then
			raise exception 'organisation_has_projects' using errcode = 'P0001';
		end if;
	end if;

	v_cleared := lead_material_counts(p_client_id, p_organisation_id);

	update pre_onboarding_invitations set answers = '{}'::jsonb where client_id = p_client_id;

	if p_organisation_id is not null then
		update chat_messages set reply_to_message_id = null, moved_by_move_id = null where organisation_id = p_organisation_id;
		delete from chat_decisions where organisation_id = p_organisation_id;
		delete from chat_message_files where organisation_id = p_organisation_id;
		delete from chat_messages where organisation_id = p_organisation_id;
		delete from chat_moves where organisation_id = p_organisation_id;
		delete from chat_room_summaries where organisation_id = p_organisation_id;
		delete from chat_whiteboards where organisation_id = p_organisation_id;

		update business_brain_pages set parent_page_id = null, folded_into_page_id = null where organisation_id = p_organisation_id;
		delete from business_brain_check_keeps where organisation_id = p_organisation_id;
		delete from business_brain_page_files where organisation_id = p_organisation_id;
		delete from business_brain_page_links where organisation_id = p_organisation_id;
		delete from business_brain_page_revisions where organisation_id = p_organisation_id;
		delete from business_brain_pages where organisation_id = p_organisation_id;
		delete from business_brain_product_parts where organisation_id = p_organisation_id;
		delete from business_brain_files where organisation_id = p_organisation_id;
		delete from business_brain_sources where organisation_id = p_organisation_id;
		delete from business_brain_parts where organisation_id = p_organisation_id;
		delete from business_brains where organisation_id = p_organisation_id;

		delete from ai_first_map_first_views where organisation_id = p_organisation_id;
		delete from organisation_data_exports where organisation_id = p_organisation_id;
		delete from organisations where id = p_organisation_id;
	end if;

	insert into lead_data_deletions (
		client_id, client_name, cleared_organisation_id, route, decided_on, delete_by, cleared, certificate, deleted_by
	)
	values (
		p_client_id, v_client_name, p_organisation_id, p_route, p_decided_on, p_delete_by, v_cleared, p_certificate, p_deleted_by
	)
	returning id into v_deletion_id;

	return v_deletion_id;
end;
$$;

revoke all on function public.lead_material_counts(uuid, uuid) from public, anon, authenticated;
revoke all on function public.clear_lead_material(uuid, uuid, text, date, date, text, uuid) from public, anon, authenticated;
grant execute on function public.lead_material_counts(uuid, uuid) to service_role;
grant execute on function public.clear_lead_material(uuid, uuid, text, date, date, text, uuid) to service_role;

commit;

notify pgrst, 'reload schema';
