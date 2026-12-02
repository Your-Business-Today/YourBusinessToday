-- 0304: a booked sales meeting is sent to Nigel's diary and the prospect's as one calendar invite.
--
-- James's story of 1 Dec 2026 (task 6e49fc24, piece fa7a59d4): "a booked meeting sends Nigel and the prospect a
-- calendar invite". The answers page sends it the moment a time is booked; the daily pre-onboarding run sends any
-- that did not go. The date it went is kept here, so it goes once.
--
-- Adds only: one column and one index on 0303's table. Safe to re-run.

begin;

alter table public.pre_onboarding_invitations add column if not exists meeting_invite_sent_at timestamptz;

create index if not exists pre_onboarding_invite_to_send on public.pre_onboarding_invitations (meeting_at)
	where meeting_at is not null and meeting_invite_sent_at is null;

commit;

notify pgrst, 'reload schema';
