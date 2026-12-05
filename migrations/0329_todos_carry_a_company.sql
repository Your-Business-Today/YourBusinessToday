-- 0329: a to-do on no project can carry the company it belongs to.
--
-- A director who works Your Business Today from one Claude Project per company sees in each
-- Project only that company's work. A to-do on a project, or under a task on one, already
-- belongs to its project's company. A to-do on no project belonged to none, so it showed in
-- no company's Project. todos.organisation_id is the company such a to-do carries: only a
-- to-do on no project holds one, since a to-do on a project takes its project's company and
-- never keeps a second copy of it. The check below holds that; the connector and the site
-- refuse a company on a to-do on a project first, and a company its owner is not on.
--
-- The to-dos already on no project are given a company only where it is certain: where their
-- owner is on exactly one organisation. The rest stay on no company until someone gives them
-- one. Deleting an organisation leaves its to-dos on no company.
--
-- The policies on public.todos are row policies and need nothing for the new column. Adds
-- only: one column, its index and one check; no row is taken away. Safe to re-run: to-dos
-- that already carry a company are left as they are. The code that reads the column stands
-- without it.

begin;

set local lock_timeout = '10s';

alter table public.todos
	add column if not exists organisation_id uuid references public.organisations (id) on delete set null;

create index if not exists todos_organisation_id_idx on public.todos (organisation_id);

do $$
begin
	if not exists (
		select 1 from pg_constraint
		where conname = 'todos_company_only_on_no_project' and conrelid = 'public.todos'::regclass
	) then
		alter table public.todos
			add constraint todos_company_only_on_no_project check (organisation_id is null or project_id is null);
	end if;
end;
$$;

with owners_on_one_organisation as (
	select membership.account_id, (array_agg(membership.organisation_id))[1] as organisation_id
	from public.organisation_members as membership
	group by membership.account_id
	having count(*) = 1
)
update public.todos as todo
set organisation_id = owner.organisation_id
from owners_on_one_organisation as owner
where owner.account_id = todo.owner_account_id
	and todo.project_id is null
	and todo.organisation_id is null;

commit;

notify pgrst, 'reload schema';
