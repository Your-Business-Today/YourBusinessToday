-- 0496: a reader of an organisation's morning brief can choose to get it by email each morning.
--
-- Task "The brief by email" (b434badf, step 2 of the morning brief story, 17 Dec 2026): "Done when a director
-- chooses to get it by email each morning, and it arrives as plain figures with a link to each." One row is one
-- person's choice for one organisation's brief; the morning run reads the rows chosen and keeps the day each brief
-- last went, so the morning's later knocks send nothing twice.
--
--   is_chosen       whether the reader wants the brief emailed; choosing no keeps the row, so the choice is a record.
--   last_sent_on    the UK date the brief last went to this reader, or null before the first.
--
-- Additive and safe to re-run: a new table only, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.morning_brief_emails (
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	account_id uuid not null references auth.users (id) on delete cascade,
	is_chosen boolean not null default true,
	chosen_at timestamptz not null default now(),
	last_sent_on date,
	primary key (organisation_id, account_id)
);

create index if not exists morning_brief_emails_chosen on public.morning_brief_emails (is_chosen) where is_chosen;

alter table public.morning_brief_emails enable row level security;

drop policy if exists "readers read their own brief email choice" on public.morning_brief_emails;
create policy "readers read their own brief email choice" on public.morning_brief_emails
	for select using (account_id = auth.uid());

commit;

notify pgrst, 'reload schema';
