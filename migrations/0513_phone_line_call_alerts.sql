-- 0513: a line's company is told the same day when a call to the line fails or the line goes quiet (task f3b30304,
-- under 7d333a07, which moves everything jewel-telephony does into YBT). 1015 was down twelve days unseen in November.
--
--   phone_line_call_alerts   each thing a line's company was told: a failed call, by its row in the call log, or a
--                            working day the line took no call. Kept so nothing is told twice, and gone with the call
--                            or the line it is about. Written only by the alerts watcher (service role).
--
-- Only the people on the line's company read its alerts, as they read its calls. Holds no caller's number or words.
-- Adds only: one new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.phone_line_call_alerts (
	id uuid primary key default gen_random_uuid(),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	kind text not null check (kind in ('failed_call', 'quiet_day')),
	call_id uuid references public.phone_line_agent_calls (id) on delete cascade,
	quiet_day date,
	sent_to text not null check (char_length(sent_to) between 3 and 254),
	alerted_at timestamptz not null default now(),
	check ((kind = 'failed_call') = (call_id is not null)),
	check ((kind = 'quiet_day') = (quiet_day is not null))
);

create unique index if not exists phone_line_call_alerts_one_per_call on public.phone_line_call_alerts (call_id) where call_id is not null;
create unique index if not exists phone_line_call_alerts_one_per_quiet_day on public.phone_line_call_alerts (phone_line_id, quiet_day) where quiet_day is not null;

alter table public.phone_line_call_alerts enable row level security;

drop policy if exists "people on the line's company read its alerts" on public.phone_line_call_alerts;
create policy "people on the line's company read its alerts" on public.phone_line_call_alerts for select using (
	exists (
		select 1 from public.phone_lines
		where phone_lines.id = phone_line_call_alerts.phone_line_id
			and public.is_organisation_member(phone_lines.organisation_id)
	)
);

commit;

notify pgrst, 'reload schema';
