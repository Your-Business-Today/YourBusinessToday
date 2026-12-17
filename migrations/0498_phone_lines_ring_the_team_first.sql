-- 0498: a phone line can ring the team first, and hand the call to the voice agent only when nobody answers or the
-- office is closed; every call that comes in this way is logged, answered or not.
--
-- Story of task 022ac31a and its chunks 1b3411c7, 92f056fe, 29d27d03 and 5d2040d3: "as client or supplier ringing a
-- Jewel company, I want my call to ring the team first, and only go to Ellie when nobody picks up or the office is
-- closed, so that I speak to a person when someone is there".
--
--   phone_lines.ring_seconds              how long the team is rung before the agent answers; null keeps the line as
--                                         it is, the agent answering every call straight away.
--   phone_lines.opens_at, closes_at       the office's hours, Monday to Friday, UK time; bank holidays are closed.
--   phone_lines.missed_call_greeting      how the agent opens a call the team missed.
--   phone_lines.voice_agent_number_id     the agent's own ids for the line, so a missed call can be handed to it.
--   phone_lines.voice_agent_assistant_id
--   phone_line_put_throughs.is_rung_first whether this person's phone rings before the agent answers.
--   phone_line_calls                      one row per call that reached YBT: the way it went and who answered.
--
-- Nothing here changes a live line: a line rings the team only once its number sends its calls to YBT, which waits
-- on Nigel agreeing the call flow. Jewel's five lines are given the agent ids jewel-telephony holds for them (vapi/
-- phone-numbers, 17 Dec 2026), Nigel's default hours, and no ring time, so they behave as today until it is set.
--
-- Adds only: new columns with defaults and one new table, nothing existing is changed or dropped. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.phone_lines
	add column if not exists ring_seconds integer check (ring_seconds between 5 and 60),
	add column if not exists opens_at time not null default '08:00',
	add column if not exists closes_at time not null default '16:00',
	add column if not exists missed_call_greeting text not null
		default 'Sorry the team couldn''t get to the phone. This is Ellie, I can take a message for them. How can I help?'
		check (char_length(missed_call_greeting) between 1 and 1000),
	add column if not exists voice_agent_number_id text check (char_length(voice_agent_number_id) between 1 and 64),
	add column if not exists voice_agent_assistant_id text check (char_length(voice_agent_assistant_id) between 1 and 64);

do $$
begin
	if not exists (select 1 from pg_constraint where conname = 'phone_lines_office_hours_in_order') then
		alter table public.phone_lines add constraint phone_lines_office_hours_in_order check (opens_at < closes_at);
	end if;
end $$;

alter table public.phone_line_put_throughs add column if not exists is_rung_first boolean not null default false;

create table if not exists public.phone_line_calls (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	call_sid text not null unique check (char_length(call_sid) between 1 and 64),
	caller text not null check (char_length(caller) between 1 and 32),
	way text not null check (way in ('rang_the_team', 'out_of_hours', 'agent_only')),
	outcome text check (outcome in ('answered', 'missed', 'caller_hung_up')),
	answered_by text check (char_length(answered_by) between 1 and 120),
	answered_seconds integer check (answered_seconds >= 0),
	started_at timestamptz not null default now()
);

create index if not exists phone_line_calls_by_line on public.phone_line_calls (phone_line_id, started_at desc);

alter table public.phone_line_calls enable row level security;

drop policy if exists "staff read phone line calls" on public.phone_line_calls;
create policy "staff read phone line calls" on public.phone_line_calls for select using (public.is_project_manager());

update public.phone_lines
set voice_agent_number_id = held.number_id, voice_agent_assistant_id = held.assistant_id
from (values
	('+447482556010', '55c639c9-01f8-4d1f-95c2-5d207c2b9911', '0b1d088e-feba-4f4e-aa1c-e32ae522d665'),
	('+447863762711', '9f9dd67b-835d-4f81-857c-718bf786e789', '945393e9-fadd-4f57-b991-aa570e3b9aac'),
	('+447782240395', '8b2c1816-87e6-4ce1-b363-603f90389c71', '0e11a90b-4e41-4e61-8f29-62905fabef38'),
	('+447401484178', 'd450c9f9-a294-4dea-85c8-a04da24d31a6', '717fe83e-f499-42c7-87c1-1b449f615d5c'),
	('+447476955870', 'f1975411-a39c-46de-8e96-7f2e8408b566', '2f03c084-f080-4592-9717-90f01f82d93b')
) as held (number, number_id, assistant_id)
where phone_lines.number = held.number and phone_lines.voice_agent_number_id is null;

commit;

notify pgrst, 'reload schema';
