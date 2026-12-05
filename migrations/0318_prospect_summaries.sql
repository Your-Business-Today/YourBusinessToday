-- 0318: one summary of each picked firm in the same data points, for ranking who is written to.
--
-- James, 5 Dec 2026 (story 7d5156b3, piece 0fb3d8de): "we can only send 25 emails so our ability to search and
-- refine who gets an email per day is important ... key financials would be great, a better summary of what has
-- been discovered as their are some consistent data points which will help with the ranking". The key financials
-- are read from company_accounts_readings (0230) and the register and are not copied here. What cannot be read is
-- kept: a Claude's summary of the five findings (0314), the same points for every firm: the kind of business, who
-- decides, what we would automate first, where its cash and its staff are heading, and how well it fits what we
-- sell, from 1 to 5, with the reason.
--
-- The limits mirror src/lib/data/prospectSummary/summaryRules.ts, which the door checks first.
--
-- Adds only: a new table, nothing existing is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.prospect_summaries (
	company_number text primary key references public.picked_prospects (company_number) on delete cascade,
	kind_of_business text not null,
	decision_maker text not null,
	automate_first text not null,
	cash_trend text not null,
	staff_trend text not null,
	fit integer not null,
	fit_reason text not null,
	recorded_by uuid references auth.users (id) on delete set null,
	recorded_at timestamptz not null default now()
);

alter table public.prospect_summaries drop constraint if exists prospect_summaries_kind_of_business_length;
alter table public.prospect_summaries add constraint prospect_summaries_kind_of_business_length
	check (char_length(kind_of_business) between 1 and 80);

alter table public.prospect_summaries drop constraint if exists prospect_summaries_decision_maker_length;
alter table public.prospect_summaries add constraint prospect_summaries_decision_maker_length
	check (char_length(decision_maker) between 1 and 160);

alter table public.prospect_summaries drop constraint if exists prospect_summaries_automate_first_length;
alter table public.prospect_summaries add constraint prospect_summaries_automate_first_length
	check (char_length(automate_first) between 1 and 240);

alter table public.prospect_summaries drop constraint if exists prospect_summaries_cash_trend;
alter table public.prospect_summaries add constraint prospect_summaries_cash_trend
	check (cash_trend in ('rising', 'steady', 'falling', 'not_known'));

alter table public.prospect_summaries drop constraint if exists prospect_summaries_staff_trend;
alter table public.prospect_summaries add constraint prospect_summaries_staff_trend
	check (staff_trend in ('rising', 'steady', 'falling', 'not_known'));

alter table public.prospect_summaries drop constraint if exists prospect_summaries_fit_range;
alter table public.prospect_summaries add constraint prospect_summaries_fit_range
	check (fit between 1 and 5);

alter table public.prospect_summaries drop constraint if exists prospect_summaries_fit_reason_length;
alter table public.prospect_summaries add constraint prospect_summaries_fit_reason_length
	check (char_length(fit_reason) between 1 and 400);

alter table public.prospect_summaries enable row level security;

drop policy if exists "project managers manage prospect summaries" on public.prospect_summaries;
create policy "project managers manage prospect summaries" on public.prospect_summaries
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
