-- 0396: a way back in for a person who has lost their second step, confirmed by an administrator and kept.
--
-- Story: "As anyone signing in to YBT, I want two-step sign-in" (task 3a3d9428, chunk 489ab17d): a person who
-- loses their second step has a recovery route an administrator can confirm, and the reset is logged.
--
--   second_step_recoveries  each time someone asked for a way back in: who, when, and once an administrator
--                           confirmed it, who did and when, which is when their second step was removed. A row
--                           is never deleted, so the table is the trail. The email addresses are kept as they
--                           were, so the trail still reads after an account is gone.
--
-- One open ask per account at a time. Administrators read every row; a person reads their own. Only the server
-- writes, so nobody confirms their own way back in.
--
-- Adds only: one new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.second_step_recoveries (
	id uuid primary key default gen_random_uuid(),
	account_id uuid references auth.users (id) on delete set null,
	account_email text not null check (char_length(account_email) between 3 and 320),
	asked_at timestamptz not null default now(),
	confirmed_by uuid references auth.users (id) on delete set null,
	confirmed_by_email text check (confirmed_by_email is null or char_length(confirmed_by_email) between 3 and 320),
	confirmed_at timestamptz
);

create unique index if not exists second_step_recoveries_one_open
	on public.second_step_recoveries (account_id) where confirmed_at is null;
create index if not exists second_step_recoveries_newest on public.second_step_recoveries (asked_at desc);

alter table public.second_step_recoveries enable row level security;

drop policy if exists "administrators and the person read ways back in" on public.second_step_recoveries;
create policy "administrators and the person read ways back in" on public.second_step_recoveries
	for select using (public.is_administrator() or account_id = auth.uid());

commit;

notify pgrst, 'reload schema';
