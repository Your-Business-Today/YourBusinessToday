-- 0297: moving a lead to Prospect is the approval to serve it, and an organisation names who may give it.
--
-- Decided by Nigel, 22 Nov 2026 (story 1a9c47de, task e487474c): no new field on the
-- client. James approves a lead as worth serving by moving it to Prospect, and only he,
-- or an approver he names, may make that move. organisation_members.approves_prospects
-- marks the people on an organisation who may; an organisation that names nobody leaves
-- the move open to its staff, as it was. James is named on Your Business Today's own
-- organisation, where he is on it.
-- Additive and safe to run twice; the code that reads it stands without it.

begin;

alter table public.organisation_members
	add column if not exists approves_prospects boolean not null default false;

create or replace function public.prospect_approvers(organisation uuid)
returns setof uuid
language sql
stable
security definer
set search_path to 'public'
as $$
	select organisation_members.account_id
	from public.organisation_members
	where organisation_members.organisation_id = organisation
		and organisation_members.approves_prospects
		and (public.can_reach_organisation(organisation) or auth.role() = 'service_role');
$$;

revoke execute on function public.prospect_approvers(uuid) from anon;

update public.organisation_members
set approves_prospects = true
where organisation_id = public.your_business_today_organisation_id()
	and account_id = (select id from auth.users where email = 'jamesbeadle1989@gmail.com')
	and not approves_prospects;

commit;

notify pgrst, 'reload schema';
