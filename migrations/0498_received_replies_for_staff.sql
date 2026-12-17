-- 0498: staff read and place the replies the site receives.
--
-- Task "Show held replies to staff and let them put one on its firm" (cc1a3fe2, chunk 2 of 15231696, 17 Dec 2026).
-- 0497 made received_approach_replies with row level security and no policy, so only the webhook's service key
-- could reach it and the Pipeline, read as the signed-in person, saw no reply. Project managers manage it, as they
-- manage prospect_approaches and pre_onboarding_invitations.
--
-- Additive and safe to re-run: one policy, dropped first if it exists.

begin;

set local lock_timeout = '10s';

drop policy if exists "project managers manage received approach replies" on public.received_approach_replies;
create policy "project managers manage received approach replies" on public.received_approach_replies
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
