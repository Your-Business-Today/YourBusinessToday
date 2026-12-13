-- 0395: a second step at sign-in, by a code emailed to the person's sign-in address.
--
-- Story: "As anyone signing in to YBT, I want two-step sign-in, so that a stolen password alone cannot open a
-- company's records" (task 3a3d9428, chunk 98bd439b). James, 13 Dec 2026: each person chooses an authenticator
-- app or a code emailed to their sign-in address. Supabase Auth keeps authenticator apps as its own factors and
-- offers no emailed code as a second factor, so that half is kept here:
--
--   emailed_second_steps        the people whose second step is a code emailed to their sign-in address.
--   emailed_second_step_codes   each code sent: its hash only, the sign-in session it was sent for, when it
--                               runs out, how many wrong tries it has had and when it was used.
--   emailed_second_step_passes  each sign-in session that has given its emailed code.
--
-- The limits mirror src/lib/data/secondStep/secondStepRules.ts. A person reads only their own rows; codes are
-- never read by anyone signed in, and only the server writes any of the three, so nobody can mark their own
-- session as passed.
--
-- Adds only: three new tables, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.emailed_second_steps (
	account_id uuid primary key references auth.users (id) on delete cascade,
	added_at timestamptz not null default now()
);

create table if not exists public.emailed_second_step_codes (
	id uuid primary key default gen_random_uuid(),
	account_id uuid not null references auth.users (id) on delete cascade,
	session_id uuid not null,
	code_hash text not null check (code_hash ~ '^[0-9a-f]{64}$'),
	wrong_tries integer not null default 0 check (wrong_tries between 0 and 5),
	expires_at timestamptz not null,
	used_at timestamptz,
	created_at timestamptz not null default now()
);

create index if not exists emailed_second_step_codes_latest
	on public.emailed_second_step_codes (account_id, session_id, created_at desc);

create table if not exists public.emailed_second_step_passes (
	session_id uuid primary key,
	account_id uuid not null references auth.users (id) on delete cascade,
	passed_at timestamptz not null default now()
);

alter table public.emailed_second_steps enable row level security;
alter table public.emailed_second_step_codes enable row level security;
alter table public.emailed_second_step_passes enable row level security;

drop policy if exists "a person reads their own emailed second step" on public.emailed_second_steps;
create policy "a person reads their own emailed second step" on public.emailed_second_steps
	for select using (account_id = auth.uid());

drop policy if exists "a person reads their own sessions' passes" on public.emailed_second_step_passes;
create policy "a person reads their own sessions' passes" on public.emailed_second_step_passes
	for select using (account_id = auth.uid());

commit;

notify pgrst, 'reload schema';
