-- 0298: each check of a client's website, so a Prospect with a weak site is flagged for a website pitch.
--
-- Nigel's ask, 17 Nov 2026 (story 1a9c47de, task 9c692078): when a lead James has
-- approved to serve has a poor website, we build a better one as a sample and pitch
-- for a meeting. A check visits the client's home page and keeps its score out of
-- 100, whether it is weak, the reasons and when. The latest check is the one that
-- counts; a Prospect whose latest check is weak shows the Website pitch flag, so a
-- lead moved off Prospect loses the flag without anything being cleared.
--
-- The limits mirror src/lib/data/websiteCheck/websiteCheckRules.ts.
-- Adds only: a new table, nothing existing is changed. Safe to re-run.

begin;

create table if not exists public.client_website_checks (
	id uuid primary key default gen_random_uuid(),
	client_id uuid not null references public.clients (id) on delete cascade,
	website text not null default '' check (char_length(website) <= 2048),
	score smallint not null check (score between 0 and 100),
	is_weak boolean not null,
	reasons text[] not null default '{}' check (cardinality(reasons) <= 20),
	checked_by uuid references auth.users (id) on delete set null,
	checked_at timestamptz not null default now()
);

create index if not exists client_website_checks_by_client
	on public.client_website_checks (client_id, checked_at desc);

alter table public.client_website_checks enable row level security;

drop policy if exists "project managers manage website checks" on public.client_website_checks;
create policy "project managers manage website checks" on public.client_website_checks
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
