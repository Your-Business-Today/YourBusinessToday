-- 0425: Trade Ready saved to a free YBT account, with reminders only for those who agreed to them.
--
-- Story: "As a CIS subcontractor, I want Trade Ready on yourbusiness.today" (task 731e214c), chunk 2b5b262c:
-- a signed-in subcontractor's checklist, statements and answers come back on another device, and a reminder is
-- emailed the day before a due date, only to someone who agreed to reminders.
--
--   trade_ready_saves              what the person's phone holds, one row per account, written by the person.
--   trade_ready_reminder_consents  every yes or no to reminders, with the words the person agreed to and when;
--                                  never changed or deleted, so the latest row is the answer and the rest the trail.
--   trade_ready_reminders_sent     each reminder emailed, once per account and date, written only by the server.
--
-- Adds only: three new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.trade_ready_saves (
	account_id uuid primary key references auth.users (id) on delete cascade,
	saved jsonb not null check (jsonb_typeof(saved) = 'object'),
	language text not null default 'en' check (language in ('en', 'pl', 'ro')),
	saved_at timestamptz not null default now()
);

alter table public.trade_ready_saves enable row level security;

drop policy if exists "a person reads their own Trade Ready save" on public.trade_ready_saves;
create policy "a person reads their own Trade Ready save" on public.trade_ready_saves
	for select using (account_id = auth.uid());
drop policy if exists "a person saves their own Trade Ready" on public.trade_ready_saves;
create policy "a person saves their own Trade Ready" on public.trade_ready_saves
	for insert with check (account_id = auth.uid());
drop policy if exists "a person updates their own Trade Ready save" on public.trade_ready_saves;
create policy "a person updates their own Trade Ready save" on public.trade_ready_saves
	for update using (account_id = auth.uid()) with check (account_id = auth.uid());

create table if not exists public.trade_ready_reminder_consents (
	id uuid primary key default gen_random_uuid(),
	account_id uuid not null references auth.users (id) on delete cascade,
	has_asked_for_reminders boolean not null,
	wording text not null check (char_length(wording) between 1 and 1000),
	language text not null check (language in ('en', 'pl', 'ro')),
	decided_at timestamptz not null default now()
);

create index if not exists trade_ready_reminder_consents_latest
	on public.trade_ready_reminder_consents (account_id, decided_at desc);

alter table public.trade_ready_reminder_consents enable row level security;

drop policy if exists "a person reads their own reminder answers" on public.trade_ready_reminder_consents;
create policy "a person reads their own reminder answers" on public.trade_ready_reminder_consents
	for select using (account_id = auth.uid());
drop policy if exists "a person gives their own reminder answer" on public.trade_ready_reminder_consents;
create policy "a person gives their own reminder answer" on public.trade_ready_reminder_consents
	for insert with check (account_id = auth.uid());

create table if not exists public.trade_ready_reminders_sent (
	account_id uuid not null references auth.users (id) on delete cascade,
	reminder_key text not null check (char_length(reminder_key) between 1 and 100),
	due_on date not null,
	sent_at timestamptz not null default now(),
	primary key (account_id, reminder_key)
);

alter table public.trade_ready_reminders_sent enable row level security;

drop policy if exists "a person reads the reminders sent to them" on public.trade_ready_reminders_sent;
create policy "a person reads the reminders sent to them" on public.trade_ready_reminders_sent
	for select using (account_id = auth.uid());

create table if not exists public.trade_ready_reminders_sent (
	account_id uuid not null references auth.users (id) on delete cascade,
	reminder_key text not null check (char_length(reminder_key) between 1 and 100),
	due_on date not null,
	sent_at timestamptz not null default now(),
	primary key (account_id, reminder_key)
);

alter table public.trade_ready_reminders_sent enable row level security;

drop policy if exists "a person reads the reminders sent to them" on public.trade_ready_reminders_sent;
create policy "a person reads the reminders sent to them" on public.trade_ready_reminders_sent
	for select using (account_id = auth.uid());

commit;

notify pgrst, 'reload schema';
