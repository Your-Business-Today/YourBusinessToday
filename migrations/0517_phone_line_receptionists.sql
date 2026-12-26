-- 0517: a company's phone line is answered by an AI receptionist that reads only what one of its chatbots may read.
--
-- Task "A number that answers" (5d1cae9b, step 2 of story f632e300; agreed with James, 17 and 18 Dec 2026). The
-- receptionist runs on ElevenLabs, which hosts an agent YBT makes and keeps for the line.
--
--   phone_line_receptionists   one row per line answered this way: the chatbot whose parts of the company's Business
--                              Brain it may read, the id of its agent on ElevenLabs, and whether it answers calls now.
--
-- The chatbot must be one of the company's own, held by its composite key. A row whose organisation is no longer its
-- line's is treated by the site as no receptionist, so a line moved to another company never answers from the first
-- company's pages. Deleting the line or the chatbot ends it. Staff read the rows, as they read the lines, and an
-- administrator writes them. Adds only: one new table. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.phone_line_receptionists (
	phone_line_id uuid primary key references public.phone_lines (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	chatbot_id uuid not null,
	agent_id text not null unique check (agent_id ~ '^[A-Za-z0-9_-]{1,64}$'),
	is_answering boolean not null default true,
	set_up_by uuid references auth.users (id) on delete set null,
	set_up_at timestamptz not null default now(),
	foreign key (chatbot_id, organisation_id)
		references public.business_brain_chatbots (id, organisation_id) on delete cascade
);

create index if not exists phone_line_receptionists_by_chatbot
	on public.phone_line_receptionists (chatbot_id, organisation_id);

create index if not exists phone_line_receptionists_by_organisation
	on public.phone_line_receptionists (organisation_id);

alter table public.phone_line_receptionists enable row level security;

drop policy if exists "staff read the lines' receptionists" on public.phone_line_receptionists;
create policy "staff read the lines' receptionists" on public.phone_line_receptionists
	for select using (public.is_project_manager());

drop policy if exists "administrators set up the lines' receptionists" on public.phone_line_receptionists;
create policy "administrators set up the lines' receptionists" on public.phone_line_receptionists
	for all using (public.is_administrator()) with check (public.is_administrator());

commit;

notify pgrst, 'reload schema';
