-- 0307: a reviewer asks for a draft approach to be written again, with a note of what should change.
--
-- James, 3 Dec 2026, on the Approaches page: "i want a rerun button so need a copy prompt say i wanna
-- add context etc and have the mcp update it". YBT calls no AI model itself, so Rerun keeps the ask on
-- the draft and a Claude redrafts it through the connector (redraft_prospect_approach), which replaces
-- the wording and clears the ask. The note's limit mirrors approachLimits.longestRedraftNote.
--
-- Adds only: two nullable columns, nothing existing is changed. Safe to re-run.

begin;

alter table public.prospect_approaches add column if not exists redraft_asked_at timestamptz;
alter table public.prospect_approaches add column if not exists redraft_note text;

do $$
begin
	if not exists (select 1 from pg_constraint where conname = 'prospect_approaches_redraft_note_length') then
		alter table public.prospect_approaches
			add constraint prospect_approaches_redraft_note_length check (redraft_note is null or char_length(redraft_note) <= 1000);
	end if;
end $$;

commit;

notify pgrst, 'reload schema';
