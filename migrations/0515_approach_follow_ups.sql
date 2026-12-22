-- 0515: a firm that has not answered its approach email can be followed up, in the same email thread.
--
-- Nigel's request of 21 Dec 2026 (task b15f8ea6): "A follow-up step for firms at Sent, sent in the same thread. Why:
-- most replies come from follow-ups, and we can't send a second email today."
--
--   approach_follow_ups             one row for each follow-up: its words, and where it has got to. One waits at a time.
--   prospect_approaches.message_id  the Message-ID the first email left with, which a follow-up answers so that mail
--                                   programs show the two together. The hourly sending reads it from Resend, which
--                                   keeps a sent email for 30 days.
--
-- The limits mirror src/lib/data/approaches/approachRules.ts and src/lib/data/followUps/followUp.ts, which the doors
-- check first. A follow-up goes when its approach does: deleting the approach deletes it.
--
-- Adds only: a table and one column that starts empty. No existing row changes. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.prospect_approaches add column if not exists message_id text
	check (char_length(message_id) between 3 and 998);

create table if not exists public.approach_follow_ups (
	id uuid primary key default gen_random_uuid(),
	approach_id uuid not null references public.prospect_approaches (id) on delete cascade,
	body text not null check (char_length(body) between 1 and 5000),
	state text not null default 'drafted' check (state in ('drafted', 'sending', 'sent', 'failed')),
	drafted_at timestamptz not null default now(),
	drafted_by uuid references auth.users (id) on delete set null,
	sent_at timestamptz,
	sent_by uuid references auth.users (id) on delete set null
);

create unique index if not exists approach_follow_ups_one_waiting on public.approach_follow_ups (approach_id) where state <> 'sent';
create index if not exists approach_follow_ups_by_approach on public.approach_follow_ups (approach_id, drafted_at);
create index if not exists approach_follow_ups_sent on public.approach_follow_ups (sent_at) where state = 'sent';

alter table public.approach_follow_ups enable row level security;

drop policy if exists "project managers manage approach follow ups" on public.approach_follow_ups;
create policy "project managers manage approach follow ups" on public.approach_follow_ups
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
