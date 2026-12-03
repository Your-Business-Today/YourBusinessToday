-- 0312: never approach — the one thing kept about a person once what the prospect network
-- held about them has been deleted (story 8c7294ae, piece 4195f787).
--
-- Asked for by James, 3 Dec 2026. A person can ask us to delete what we hold about them,
-- or say no to an approach: either way their screenshots, positions, credentials,
-- connections and profile fields are deleted, their next step is cleared, and the person
-- row keeps only the mark that they must never be approached, with when and why.
--
-- Staff may remove a capture's file, and only a capture's, so deleting from the person page
-- takes the screenshots' files with them. Two new columns on people and one storage policy;
-- no existing row is changed. Additive and safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.people add column if not exists never_approach_since timestamptz;
alter table public.people add column if not exists never_approach_reason text;

alter table public.people drop constraint if exists people_never_approach_reason;
alter table public.people add constraint people_never_approach_reason
	check (never_approach_reason is null or never_approach_reason in ('asked_to_be_forgotten', 'said_no'));

drop policy if exists "project managers remove prospect capture files" on storage.objects;
create policy "project managers remove prospect capture files" on storage.objects
	for delete using (
		bucket_id = 'task-attachments'
		and public.is_project_manager()
		and exists (select 1 from public.prospect_captures capture where capture.storage_path = name)
	);

commit;

notify pgrst, 'reload schema';
