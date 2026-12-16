-- 0482: each approach email can carry the test round and version it belongs to.
--
-- Nigel's query of 16 Dec 2026 (task aa34cf35), scope agreed with James the same day: outreach is tested in rounds
-- of 10, changing one thing each round (for example close C1 against C2), and the rounds were kept in a spreadsheet
-- outside YBT. An email now carries its round and version, set on its Pipeline card or by a Claude, and the Pipeline
-- counts sent, replied and meetings booked for each round and version.
--
-- Neither column touches the wording, so the stand-down trigger of 0321 leaves a lined up email lined up.
-- The limits mirror src/lib/data/approaches/approachTestLabel.ts, which the doors check first.
--
-- Adds only: two columns that start empty and an index. No existing row changes. Safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.prospect_approaches add column if not exists test_round integer
	check (test_round between 1 and 999);
alter table public.prospect_approaches add column if not exists test_version text
	check (char_length(test_version) between 1 and 20);

create index if not exists prospect_approaches_tested
	on public.prospect_approaches (test_round, test_version)
	where test_round is not null or test_version is not null;

commit;

notify pgrst, 'reload schema';
