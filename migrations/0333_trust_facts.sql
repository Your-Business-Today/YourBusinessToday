-- 0333: the facts the trust and security page reads from YBT's records.
--
-- Story of task cced7cbe, piece c1f46ff2: "the certificate, ICO number, providers, backups and insurance come from
-- the records with a last-checked date, and the hourly run hides any fact that lapses". One row per fact, keyed by
-- the names in src/lib/data/trustAndSecurity/trustFactKeys.ts. Administrators record a fact on /admin/trust-facts
-- or through the connector's record_trust_fact; recording it again replaces it. The page leaves out a fact a day
-- past its lapse date, and the trust_facts watch puts a to-do on whoever recorded it, once, noted in
-- lapse_flagged_on. The limits mirror src/lib/data/trustAndSecurity/trustFactRules.ts, which the doors check first.
--
-- Adds only: a new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.trust_facts (
	key text primary key check (
		key in ('cyber_essentials', 'ico_registration', 'cyber_insurance', 'last_restore_test', 'other_providers')
	),
	statement text not null check (char_length(statement) between 1 and 400),
	evidence_address text check (evidence_address is null or char_length(evidence_address) between 1 and 500),
	last_checked_on date not null,
	lapses_on date,
	recorded_by uuid references auth.users (id) on delete set null,
	recorded_at timestamptz not null default now(),
	lapse_flagged_on date,
	constraint trust_fact_lapses_after_checked check (lapses_on is null or lapses_on >= last_checked_on)
);

alter table public.trust_facts enable row level security;

drop policy if exists "project managers read trust facts" on public.trust_facts;
create policy "project managers read trust facts" on public.trust_facts
	for select using (public.is_project_manager());

drop policy if exists "administrators keep trust facts" on public.trust_facts;
create policy "administrators keep trust facts" on public.trust_facts
	for all using (public.is_administrator()) with check (public.is_administrator());

commit;

notify pgrst, 'reload schema';
