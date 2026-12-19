-- 0504: every call the voice agent took on a client line is kept in YBT for a year, with any stretch of days that
-- could not be fetched named as a gap.
--
-- Story of task 78b18afa, under 7d333a07: "as the Jewel office team, and YBT running phone lines as a service, I want
-- everything jewel-telephony does today to run from YBT". This chunk is its call archive: "each call (time, line,
-- outcome, call details, summary, transcript) is kept in YBT's call log, pulled from Vapi at least weekly because
-- Vapi keeps only 14 days. Kept 365 days, then deleted. Any period that could not be fetched is recorded and shown as a
-- gap. Transcripts are personal data: only staff of the line's company see them."
--
--   phone_line_agent_calls   one row per call the voice agent took on a line, keyed on the agent's own call id, so a
--                            call fetched twice is kept once. Written only by the daily fetch (service role).
--   phone_line_call_gaps     a stretch of time whose calls could not be fetched from the voice agent, for every line.
--
-- Only the people on the line's company read its calls: not YBT staff as such, because a transcript is the caller's
-- personal data. The gaps say nothing about any caller, so staff and everyone on a company with a line read them.
--
-- Adds only: two new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.phone_line_agent_calls (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	agent_call_id text not null unique check (char_length(agent_call_id) between 1 and 64),
	caller text check (char_length(caller) between 1 and 32),
	started_at timestamptz not null,
	ended_at timestamptz,
	ended_reason text check (char_length(ended_reason) between 1 and 200),
	summary text not null default '' check (char_length(summary) <= 20000),
	details jsonb not null default '{}'::jsonb,
	transcript text not null default '' check (char_length(transcript) <= 200000),
	fetched_at timestamptz not null default now()
);

create index if not exists phone_line_agent_calls_by_line on public.phone_line_agent_calls (phone_line_id, started_at desc);
create index if not exists phone_line_agent_calls_by_age on public.phone_line_agent_calls (started_at);

create table if not exists public.phone_line_call_gaps (
	id uuid primary key default gen_random_uuid(),
	gap_from timestamptz not null,
	gap_to timestamptz not null,
	reason text not null check (char_length(reason) between 1 and 300),
	recorded_at timestamptz not null default now(),
	check (gap_from < gap_to)
);

alter table public.phone_line_agent_calls enable row level security;
alter table public.phone_line_call_gaps enable row level security;

drop policy if exists "people on the line's company read its calls" on public.phone_line_agent_calls;
create policy "people on the line's company read its calls" on public.phone_line_agent_calls for select using (
	exists (
		select 1 from public.phone_lines
		where phone_lines.id = phone_line_agent_calls.phone_line_id
			and public.is_organisation_member(phone_lines.organisation_id)
	)
);

drop policy if exists "staff and line companies read call gaps" on public.phone_line_call_gaps;
create policy "staff and line companies read call gaps" on public.phone_line_call_gaps for select using (
	public.is_project_manager()
	or exists (select 1 from public.phone_lines where public.is_organisation_member(phone_lines.organisation_id))
);

commit;

notify pgrst, 'reload schema';
