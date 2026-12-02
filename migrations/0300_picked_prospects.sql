-- 0300: the firms Your Business Today picks to approach by itself, and the email found for each.
--
-- James's story of 1 Dec 2026 (task 6e49fc24, piece 06e96019): YBT finds prospects in
-- any trade with nobody building a list. The prospect_picking watcher reads the
-- accounts YBT already holds (company_accounts_readings) against the register
-- (register_companies) and keeps one row here per firm it picks: an active limited
-- company with enough cash at bank and a staff count in the band, with the figures
-- it was picked on. Its name, address and whether it is already on the clients
-- register are read from those tables when the list is read, never copied here.
-- A Claude on a schedule then finds a business email address on the firm's own
-- public pages and keeps it with the page it came from, or that none was found.
--
-- The limits mirror src/lib/data/pickedProspects/pickedProspectRules.ts, which the
-- door checks before anything is written.
--
-- Adds only: a new table, nothing existing is changed. Safe to re-run.

begin;

create table if not exists public.picked_prospects (
	company_number text primary key check (company_number ~ '^[A-Z0-9]{8}$'),
	cash numeric not null check (abs(cash) <= 99999999999999),
	average_employees integer not null check (average_employees between 0 and 10000000),
	accounts_made_up_to date,
	picked_at timestamptz not null default now(),
	email text not null default '' check (char_length(email) <= 254),
	email_source_url text not null default '' check (char_length(email_source_url) <= 2000),
	email_searched_at timestamptz,
	email_searched_by uuid references auth.users (id) on delete set null
);

create index if not exists picked_prospects_newest on public.picked_prospects (picked_at desc);
create index if not exists picked_prospects_needing_email on public.picked_prospects (picked_at) where email_searched_at is null;

alter table public.picked_prospects enable row level security;

drop policy if exists "project managers manage picked prospects" on public.picked_prospects;
create policy "project managers manage picked prospects" on public.picked_prospects
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
