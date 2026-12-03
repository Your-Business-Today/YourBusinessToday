-- 0314: research before any approach email — five findings on every picked firm, each
-- with the public page it was read on, and the finding each paragraph of a draft used.
--
-- James, 3 Dec 2026 (story 470c97f9, piece f9b0863a): "i feel like we are drafting emails
-- without doing enough research". The five are what they do, who decides, the numbers, in
-- the news, and how it runs with what we would automate first. A draft is refused until all
-- five are kept, so the ready-to-approach view now also asks for them, and a new view lists
-- the firms still to research, a firm whose draft waits unsent among them so it can be
-- redrafted from its findings. A draft from before the research keeps its wording; its
-- paragraph_findings stays null.
--
-- The limits mirror src/lib/data/prospectResearch/researchTopics.ts, which the door checks
-- first. Adds a table, a column and a view, and redefines the ready view with the same
-- columns and one more condition. No row is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.prospect_research_findings (
	id uuid primary key default gen_random_uuid(),
	company_number text not null references public.picked_prospects (company_number) on delete cascade,
	topic text not null,
	finding text not null,
	source_url text not null,
	recorded_by uuid references auth.users (id) on delete set null,
	recorded_at timestamptz not null default now()
);

alter table public.prospect_research_findings drop constraint if exists prospect_research_findings_topic;
alter table public.prospect_research_findings add constraint prospect_research_findings_topic
	check (topic in ('what_they_do', 'who_decides', 'the_numbers', 'in_the_news', 'how_it_runs'));
alter table public.prospect_research_findings drop constraint if exists prospect_research_findings_finding_length;
alter table public.prospect_research_findings add constraint prospect_research_findings_finding_length
	check (char_length(finding) between 1 and 1200);
alter table public.prospect_research_findings drop constraint if exists prospect_research_findings_source_length;
alter table public.prospect_research_findings add constraint prospect_research_findings_source_length
	check (char_length(source_url) between 1 and 2000);

create unique index if not exists prospect_research_findings_one_per_topic
	on public.prospect_research_findings (company_number, topic);

alter table public.prospect_approaches add column if not exists paragraph_findings text[];

alter table public.prospect_approaches drop constraint if exists prospect_approaches_paragraph_findings;
alter table public.prospect_approaches add constraint prospect_approaches_paragraph_findings
	check (paragraph_findings is null or paragraph_findings <@ array['what_they_do', 'who_decides', 'the_numbers', 'in_the_news', 'how_it_runs', 'none']::text[]);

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
		)
		and (
			select count(*) from public.prospect_research_findings finding
			where finding.company_number = picked.company_number
		) = 5;

create or replace view public.picked_prospects_needing_research with (security_invoker = true) as
	select picked.*
	from public.picked_prospects picked
	where not exists (
			select 1 from public.prospect_approaches approach
			where approach.company_number = picked.company_number and approach.state not in ('removed', 'drafted')
		)
		and not exists (
			select 1 from public.suppressed_companies suppressed
			where suppressed.company_number = picked.company_number
		)
		and (
			select count(*) from public.prospect_research_findings finding
			where finding.company_number = picked.company_number
		) < 5;

alter table public.prospect_research_findings enable row level security;

drop policy if exists "project managers manage prospect research" on public.prospect_research_findings;
create policy "project managers manage prospect research" on public.prospect_research_findings
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
