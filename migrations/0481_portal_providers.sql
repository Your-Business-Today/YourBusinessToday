-- 0481: each client portal's own providers, for the trust and security page.
--
-- Task 25d5c8aa (story cced7cbe). James, 13 Dec 2026: the providers differ by portal, so the page names each
-- portal's providers from that portal's own integrations, not one fixed list. One row per customer portal project,
-- recorded from what the portal's own connector says it connects to. Recording it again replaces it. Like a trust
-- fact (0333), it carries the day it was last checked and may lapse: the page leaves it out a day after its lapse
-- date, and the trust_facts watch puts a to-do on whoever recorded it, once, noted in lapse_flagged_on. The limits
-- mirror src/lib/data/trustAndSecurity/portalProvidersRules.ts, which the doors check first.
--
-- Adds only: a new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.portal_providers (
	project_id uuid primary key references public.projects (id) on delete cascade,
	statement text not null check (char_length(statement) between 1 and 1000),
	evidence_address text check (evidence_address is null or char_length(evidence_address) between 1 and 500),
	last_checked_on date not null,
	lapses_on date,
	recorded_by uuid references auth.users (id) on delete set null,
	recorded_at timestamptz not null default now(),
	lapse_flagged_on date,
	constraint portal_providers_lapse_after_checked check (lapses_on is null or lapses_on >= last_checked_on)
);

alter table public.portal_providers enable row level security;

drop policy if exists "project managers read portal providers" on public.portal_providers;
create policy "project managers read portal providers" on public.portal_providers
	for select using (public.is_project_manager());

drop policy if exists "administrators keep portal providers" on public.portal_providers;
create policy "administrators keep portal providers" on public.portal_providers
	for all using (public.is_administrator()) with check (public.is_administrator());

commit;

notify pgrst, 'reload schema';
