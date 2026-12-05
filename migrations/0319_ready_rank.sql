-- 0319: the emails at Ready to send are ranked, so the few that can go each day are the best ones.
--
-- James, 5 Dec 2026 (story 7d5156b3, piece 28c6c6cd): "we can only send 25 emails so our ability to search and refine
-- who gets an email per day is important ... allows us to rank the bottleneck, which i think is ready to send". Each
-- email waiting to go has a place, ready_rank, counted from 1; one nobody has placed yet has none and sits below the
-- placed ones, the oldest draft first. Linked firms share one email (0316) and so one place. A person moves an
-- email on the Pipeline and a Claude through the connector; rank_ready_approaches writes the whole order in one
-- statement, so two people moving at once never leave two emails in one place.
--
-- The limit mirrors src/lib/data/approachRanking/rankRules.ts, which the door checks first.
--
-- Adds only: one nullable column, an index and a function. No row is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.prospect_approaches add column if not exists ready_rank integer;

alter table public.prospect_approaches drop constraint if exists prospect_approaches_ready_rank_range;
alter table public.prospect_approaches add constraint prospect_approaches_ready_rank_range
	check (ready_rank is null or ready_rank between 1 and 100000);

create index if not exists prospect_approaches_ready_rank on public.prospect_approaches (ready_rank)
	where state in ('drafted', 'failed');

create or replace function public.rank_ready_approaches(ranked_company_numbers text[])
returns void
language sql
security invoker
set search_path = ''
as $$
	update public.prospect_approaches approach
	set ready_rank = placed.place
	from unnest(ranked_company_numbers) with ordinality as placed (company_number, place)
	where approach.company_number = placed.company_number
		and approach.state in ('drafted', 'failed');
$$;

grant execute on function public.rank_ready_approaches(text[]) to authenticated, service_role;

commit;

notify pgrst, 'reload schema';
