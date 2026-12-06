-- 0330: a lead accepts short first terms on Your Business Today's link before anything reads its systems.
--
-- Story of task 7e7f6f10: "As a lead invited by YBT, I want short first terms to accept on YBT's link before
-- anything reads my systems, so that I know what is read, why, and that it is deleted if I do not go ahead."
-- Staff make one link per lead per version of the terms, from the lead's page or the connector's
-- make_lead_first_terms_link. The page it opens needs no sign-in and reads and writes this table with the service
-- key by its token, as the pre-onboarding page does (0303). The lead accepts by giving their own name and role,
-- kept here with when they did. Until a lead has accepted the version in force, nothing that brings its own
-- material into its organisation runs.
--
-- One link per lead and version: making it again gives back the same link. A changed wording is a new version,
-- so a new link. The limits mirror src/lib/data/leadFirstTerms/firstTermsAcceptanceRules.ts, which the doors
-- check first.
--
-- Adds only: a new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.lead_first_terms_links (
	id uuid primary key default gen_random_uuid(),
	client_id uuid not null references public.clients (id) on delete cascade,
	terms_version text not null check (char_length(terms_version) between 1 and 20),
	token uuid not null unique default gen_random_uuid(),
	made_by uuid references auth.users (id) on delete set null,
	made_at timestamptz not null default now(),
	accepted_name text check (char_length(accepted_name) between 1 and 120),
	accepted_role text check (char_length(accepted_role) between 1 and 120),
	accepted_at timestamptz,
	constraint lead_first_terms_accepted_whole check (
		(accepted_at is null and accepted_name is null and accepted_role is null)
		or (accepted_at is not null and accepted_name is not null and accepted_role is not null)
	),
	constraint lead_first_terms_one_link_a_version unique (client_id, terms_version)
);

alter table public.lead_first_terms_links enable row level security;

drop policy if exists "project managers manage lead first terms links" on public.lead_first_terms_links;
create policy "project managers manage lead first terms links" on public.lead_first_terms_links
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
