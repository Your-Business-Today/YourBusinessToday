-- 0301: approach emails drafted into a batch, reviewed as a whole, then sent by YBT itself.
--
-- James's story of 1 Dec 2026 (task 6e49fc24, piece db03a8c8): "we should have a general
-- review before sending stuff in batches that can then be switched on to auto when we are
-- happy". A Claude on a schedule drafts an approach for each picked firm (0300) into the
-- open batch. Staff read the batch, take any one email out, and approve or reject it as a
-- whole. An approved batch is sent from YBT's own address, each email with its own opt-out
-- link, up to a daily cap. approach_sending holds the one switch an administrator turns on
-- for automatic sending, after which the daily run sends the open batch without review.
-- An opt-out puts the company on suppressed_companies (0079), which the picker and every
-- loader already skip, so it holds for good.
--
-- The limits mirror src/lib/data/approaches/approachRules.ts, which the door checks first.
--
-- Adds only: new tables and a view, nothing existing is changed. Safe to re-run.

begin;

create table if not exists public.approach_batches (
	id uuid primary key default gen_random_uuid(),
	opened_at timestamptz not null default now(),
	outcome text check (outcome in ('approved', 'rejected')),
	reviewed_at timestamptz,
	reviewed_by uuid references auth.users (id) on delete set null,
	is_sent_automatically boolean not null default false
);

create unique index if not exists approach_batches_one_open on public.approach_batches ((outcome is null)) where outcome is null;

create table if not exists public.prospect_approaches (
	id uuid primary key default gen_random_uuid(),
	batch_id uuid not null references public.approach_batches (id) on delete cascade,
	company_number text not null check (company_number ~ '^[A-Z0-9]{8}$'),
	to_email text not null check (char_length(to_email) between 3 and 254),
	subject text not null check (char_length(subject) between 1 and 200),
	body text not null check (char_length(body) between 1 and 5000),
	state text not null default 'drafted' check (state in ('drafted', 'removed', 'sent', 'failed', 'withheld')),
	drafted_at timestamptz not null default now(),
	drafted_by uuid references auth.users (id) on delete set null,
	sent_at timestamptz,
	opt_out_token uuid not null unique default gen_random_uuid(),
	opted_out_at timestamptz
);

create unique index if not exists prospect_approaches_once_per_firm on public.prospect_approaches (company_number) where state <> 'removed';
create index if not exists prospect_approaches_by_batch on public.prospect_approaches (batch_id, drafted_at);
create index if not exists prospect_approaches_sent on public.prospect_approaches (sent_at) where state = 'sent';

create table if not exists public.approach_sending (
	is_the_one_row boolean primary key default true check (is_the_one_row),
	is_automatic boolean not null default false,
	switched_by uuid references auth.users (id) on delete set null,
	switched_at timestamptz
);

insert into public.approach_sending (is_the_one_row) values (true) on conflict do nothing;

create or replace view public.picked_prospects_ready_to_approach with (security_invoker = true) as
	select picked.*
	from public.picked_prospects picked
	where picked.email <> ''
		and not exists (
			select 1 from public.prospect_approaches approach
			where approach.company_number = picked.company_number and approach.state <> 'removed'
		)
		and not exists (
			select 1 from public.suppressed_companies suppressed
			where suppressed.company_number = picked.company_number
		);

alter table public.approach_batches enable row level security;
alter table public.prospect_approaches enable row level security;
alter table public.approach_sending enable row level security;

drop policy if exists "project managers manage approach batches" on public.approach_batches;
create policy "project managers manage approach batches" on public.approach_batches
	for all using (public.is_project_manager()) with check (public.is_project_manager());

drop policy if exists "project managers manage prospect approaches" on public.prospect_approaches;
create policy "project managers manage prospect approaches" on public.prospect_approaches
	for all using (public.is_project_manager()) with check (public.is_project_manager());

drop policy if exists "project managers read approach sending" on public.approach_sending;
create policy "project managers read approach sending" on public.approach_sending
	for select using (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
