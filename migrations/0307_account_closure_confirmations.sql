-- 0307: a client's managers are told in writing when one of its people's accounts is closed.
--
-- Task 781ed88e (story f06a2c44): when a manager of an organisation, or staff, takes one person off it, every
-- other manager of the organisation with an email address is sent a short confirmation of the day that
-- person's access ended, with a copy to consulting@, as the end-of-service confirmation is sent (0306). Each
-- row keeps one email as it was sent, with how its sending went: the organisation's sent log of it.
--
-- The closing of every account at the end of service is not this; it is the end-of-service work's own.
-- The limits mirror src/lib/server/accountClosure/accountClosureRecord.ts, which checks every value before
-- it is written.
--
-- Adds only: one new table. Nothing that exists is altered. Safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.account_closure_confirmations (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	closed_account_id uuid references auth.users (id) on delete set null,
	closed_name text not null check (char_length(closed_name) between 1 and 200),
	closed_email text not null check (char_length(closed_email) between 3 and 254),
	closed_on date not null,
	closed_by uuid references auth.users (id) on delete set null,
	recipient_account_id uuid references auth.users (id) on delete set null,
	recipient_name text not null check (char_length(recipient_name) between 1 and 200),
	recipient_email text not null check (char_length(recipient_email) between 3 and 254),
	subject text not null check (char_length(subject) between 1 and 300),
	body text not null check (char_length(body) between 1 and 5000),
	delivery text not null check (delivery in ('sent', 'skipped', 'failed')),
	recorded_at timestamptz not null default now()
);

create index if not exists account_closure_confirmations_by_organisation
	on public.account_closure_confirmations (organisation_id, recorded_at desc);

alter table public.account_closure_confirmations enable row level security;

drop policy if exists "staff read account closure confirmations" on public.account_closure_confirmations;
create policy "staff read account closure confirmations" on public.account_closure_confirmations
	for select using (public.is_administrator());

commit;

notify pgrst, 'reload schema';
