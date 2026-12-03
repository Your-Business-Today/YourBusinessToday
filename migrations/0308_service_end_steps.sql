-- 0308: what follows a client's end-of-service confirmation, each step kept on the day it was taken.
--
-- Task ff711483 (follows f06a2c44, 0306): once a client has been sent its confirmation, YBT reminds it 10 days
-- before the self-service export closes, records the final export delivered (and emails where to find it), records
-- the data deleted (and emails the certificate of deletion), and closes its people's portal accounts on the date it
-- was given. Each step is one row here, taken once per confirmation: the organisation's record of its exit, and the
-- sent log of each email, as it was sent. Nothing here deletes a client's data; a person records a deletion they made.
--
-- The limits mirror src/lib/server/serviceEnding/exitSteps/exitStepRecord.ts, which checks every value before it is
-- written.
--
-- Adds only: one new table. Nothing that exists is altered. Safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.service_end_steps (
	id uuid primary key default gen_random_uuid(),
	confirmation_id uuid not null references public.service_end_confirmations (id) on delete cascade,
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	kind text not null check (kind in ('export_reminder', 'final_export', 'data_deleted', 'accounts_closed')),
	done_on date not null,
	done_at timestamptz not null default now(),
	done_by uuid references auth.users (id) on delete set null,
	detail text not null default '' check (char_length(detail) <= 4000),
	recipient_email text check (char_length(recipient_email) between 3 and 254),
	subject text check (char_length(subject) between 1 and 200),
	body text check (char_length(body) between 1 and 5000),
	sent_at timestamptz,
	unique (confirmation_id, kind)
);

create index if not exists service_end_steps_by_organisation
	on public.service_end_steps (organisation_id, done_at);

alter table public.service_end_steps enable row level security;

drop policy if exists "staff read service end steps" on public.service_end_steps;
create policy "staff read service end steps" on public.service_end_steps
	for select using (public.is_administrator());

commit;

notify pgrst, 'reload schema';
