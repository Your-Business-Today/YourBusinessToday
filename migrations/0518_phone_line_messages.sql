-- 0518: a message a line's receptionist takes is kept with its call and lands as a to-do, a lead or a request.
--
-- Task "Messages land in YBT" (c9967ffd, step 3 of story f632e300; agreed with James, 17 and 18 Dec 2026).
--
--   phone_line_messages                        one row per message, as the caller gave it, with the to-do, lead or
--                                              request it was raised as. The same words on one call are kept once.
--                                              Written by the server alone and deleted with the calls, after 365 days.
--   phone_line_put_throughs.account_id         the account of someone callers ask for, whose list their messages reach.
--   phone_line_receptionists.requests_project_id   the project a line's requests are raised on; none makes them to-dos.
--   clients and people lead sources            gain 'phone_call'.
--
-- Only the people on the line's company read its messages, as they alone read its calls. They now read their own
-- company's lines too: until here only YBT staff could, so the call log, which reads each call through its line, showed
-- nothing to anyone on a company who is not also YBT staff.
--
-- Additive and safe to re-run: each lead source check is added again with every value it allowed before, and one more.

begin;

set local lock_timeout = '10s';

alter table public.phone_line_put_throughs
	add column if not exists account_id uuid references public.profiles (id) on delete set null;

alter table public.phone_line_receptionists
	add column if not exists requests_project_id uuid references public.projects (id) on delete set null;

create table if not exists public.phone_line_messages (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	agent_call_id text not null check (char_length(agent_call_id) between 1 and 64),
	kind text not null check (kind in ('message', 'lead', 'request')),
	asked_for text not null default '' check (char_length(asked_for) <= 120),
	caller_name text not null default '' check (char_length(caller_name) <= 120),
	caller_company text not null default '' check (char_length(caller_company) <= 120),
	callback_number text not null default '' check (char_length(callback_number) <= 32),
	message text not null check (char_length(message) between 1 and 2000),
	message_key text generated always as (md5(message)) stored,
	is_urgent boolean not null default false,
	taken_at timestamptz not null default now(),
	landed_at timestamptz,
	landed_for uuid references public.profiles (id) on delete set null,
	todo_id uuid references public.todos (id) on delete set null,
	client_id uuid references public.clients (id) on delete set null,
	task_id uuid references public.tasks (id) on delete set null,
	unique (agent_call_id, message_key)
);

create index if not exists phone_line_messages_by_line on public.phone_line_messages (phone_line_id, taken_at desc);
create index if not exists phone_line_messages_by_age on public.phone_line_messages (taken_at);

alter table public.phone_line_messages enable row level security;

drop policy if exists "people on the line's company read its messages" on public.phone_line_messages;
create policy "people on the line's company read its messages" on public.phone_line_messages
	for select using (
		exists (
			select 1 from public.phone_lines
			where phone_lines.id = phone_line_messages.phone_line_id
				and public.is_organisation_member(phone_lines.organisation_id)
		)
	);

drop policy if exists "people read their own company's phone lines" on public.phone_lines;
create policy "people read their own company's phone lines" on public.phone_lines
	for select using (public.is_organisation_member(organisation_id));

alter table public.clients drop constraint if exists clients_lead_source_check;
alter table public.clients add constraint clients_lead_source_check
	check (lead_source in ('staff', 'website', 'research', 'companies_house', 'sighting', 'food_hygiene', 'places_dataset', 'sign_up', 'network', 'self_connected', 'phone_call'));

alter table public.people drop constraint if exists people_lead_source_check;
alter table public.people add constraint people_lead_source_check
	check (lead_source in ('staff', 'website', 'research', 'companies_house', 'sighting', 'food_hygiene', 'places_dataset', 'sign_up', 'network', 'self_connected', 'phone_call'));

commit;

notify pgrst, 'reload schema';
