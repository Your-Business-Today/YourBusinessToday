-- 0505: a change to a line's greeting is pushed to the voice agent (Ellie, on Vapi) only once an administrator
-- approves it, and only where the agent still holds what YBT last knew.
--
-- Story of task ccc497bc, under 7d333a07: jewel-telephony's apply workflow, run from YBT. Only the fields that changed
-- are sent; a line whose agent was edited in the Vapi dashboard meanwhile is refused, not overwritten; no secret is
-- sent; nothing is created or deleted in Vapi.
--
--   phone_lines.greeting_known_on_agent  the greeting YBT last knew the agent to hold; null until it is read or pushed.
--   phone_line_agent_pushes              one row per change asked to be pushed: what the agent was known to hold,
--                                         what it is to hold, and how the approval went.
--
-- Jewel's five lines were seeded on 16 Dec 2026 with the greetings their agents held, so those are what YBT knew.
--
-- Adds only: one column, one table and the known greetings of lines that hold an agent. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.phone_lines
	add column if not exists greeting_known_on_agent text check (char_length(greeting_known_on_agent) <= 1000);

create table if not exists public.phone_line_agent_pushes (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	setting text not null check (setting in ('first_message')),
	known_value text check (char_length(known_value) <= 1000),
	new_value text not null check (char_length(new_value) between 1 and 1000),
	asked_by uuid references auth.users (id) on delete set null,
	asked_at timestamptz not null default now(),
	outcome text check (outcome in ('pushed', 'already_live', 'refused_drift', 'failed', 'declined')),
	note text check (char_length(note) <= 2000),
	decided_by uuid references auth.users (id) on delete set null,
	decided_at timestamptz
);

create index if not exists phone_line_agent_pushes_by_line on public.phone_line_agent_pushes (phone_line_id, asked_at desc);
create unique index if not exists phone_line_agent_pushes_one_waiting
	on public.phone_line_agent_pushes (phone_line_id, setting) where outcome is null;

alter table public.phone_line_agent_pushes enable row level security;

drop policy if exists "staff read agent pushes" on public.phone_line_agent_pushes;
create policy "staff read agent pushes" on public.phone_line_agent_pushes for select using (public.is_project_manager());
drop policy if exists "administrators keep agent pushes" on public.phone_line_agent_pushes;
create policy "administrators keep agent pushes" on public.phone_line_agent_pushes
	for all using (public.is_administrator()) with check (public.is_administrator());

update public.phone_lines
set greeting_known_on_agent = greeting
where voice_agent_assistant_id is not null
	and greeting_known_on_agent is null
	and line_code in ('1011', '1012', '1013', '1014', '1015');

commit;

notify pgrst, 'reload schema';
