-- 0331: a to-do a board meeting raised on no project carries the meeting's company.
--
-- From now on the briefing to-dos, the board actions with no project and the Business
-- News stories raised as one's own to-do carry the company of their meeting or news item,
-- when their owner may hold it: one of its people, one of its sitting Boardroom directors,
-- or a portal contact of the client it was made for (canHoldCompanyTodo in
-- src/lib/server/todos/companyTodoHolder.ts, which this mirrors once, here).
--
-- Of the to-dos raised before, only a board action's is certainly linked to its company:
-- boardroom_action_raisings keeps the id it was made with (made_id) beside the meeting's
-- organisation. A briefing to-do or a news to-do names its meeting or story only in its
-- words, so those are left as they are.
--
-- Adds only: no column, no row is taken away, and a to-do that already carries a company,
-- or sits on a project, is left as it is, so it is safe to run twice. Needs 0329.

begin;

set local lock_timeout = '10s';

update public.todos as todo
set organisation_id = raising.organisation_id
from public.boardroom_action_raisings as raising
where raising.raised_as = 'todo'
	and raising.made_id = todo.id
	and todo.project_id is null
	and todo.organisation_id is null
	and todo.owner_account_id is not null
	and (
		exists (
			select 1 from public.organisation_members as membership
			where membership.organisation_id = raising.organisation_id
				and membership.account_id = todo.owner_account_id
		)
		or exists (
			select 1 from public.boardroom_directors as director
			where director.organisation_id = raising.organisation_id
				and director.account_id = todo.owner_account_id
				and director.stood_down_at is null
		)
		or exists (
			select 1 from public.organisations as organisation
			join public.client_contacts as contact on contact.client_id = organisation.client_id
			where organisation.id = raising.organisation_id
				and contact.account_id = todo.owner_account_id
		)
	);

commit;
