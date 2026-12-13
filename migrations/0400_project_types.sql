-- 0400: a project has a type, and a type names its reference project.
--
-- Story: "As the owner, I want each project tagged with its type, such as customer portal, so that a shared fault
-- is fixed on every product of the type at once and a new one is created from the live products, with no template
-- in between" (James, 13 Dec 2026, task 94c33ed1; this chunk cd048dd4). The live portals are the truth and the
-- Portal Template project is closed.
--
--   project_types           one kind of product. key is what the code names it by, name is what people read, and
--                           reference_project_id is the project whose copy wins when two of the type disagree.
--   projects.project_type   the type the project is, or none.
--
-- The first type is customer portal, with Jewel PFP Portal as its reference. Jewel PFP Portal, Jewel Property
-- Serve Portal and ConservAqua Portal are customer portals; Jewel Bespoke Build's portal is being archived and gets
-- no type. A project already given a type keeps it, and a reference already chosen is kept, so a re-run changes
-- nothing.
--
-- Everyone signed in reads the types; staff choose a type's reference. The type of a project is written as the
-- project's other details are, under the projects table's own rules.
--
-- Adds one table and one column, and fills only what is empty. Safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.project_types (
	key text primary key check (key ~ '^[a-z_]{1,40}$'),
	name text not null check (char_length(name) between 1 and 60),
	reference_project_id uuid references public.projects (id) on delete set null,
	created_at timestamptz not null default now()
);

alter table public.project_types enable row level security;

drop policy if exists "the signed in read project types" on public.project_types;
create policy "the signed in read project types" on public.project_types
	for select using (auth.uid() is not null);

drop policy if exists "staff choose a type's reference" on public.project_types;
create policy "staff choose a type's reference" on public.project_types
	for update using (public.is_project_manager()) with check (public.is_project_manager());

alter table public.projects
	add column if not exists project_type text references public.project_types (key) on delete set null;

create index if not exists projects_by_type on public.projects (project_type) where project_type is not null;

insert into public.project_types (key, name)
values ('customer_portal', 'Customer portal')
on conflict (key) do nothing;

update public.projects
set project_type = 'customer_portal'
where id in (
		'fc333447-4e74-4dd9-aa6b-a9db68e0a537',
		'86e5634f-bf01-4d01-9358-c8b98b128299',
		'5035dc26-f165-4c9b-b308-4eb7aaaa2769'
	)
	and project_type is null;

update public.project_types
set reference_project_id = 'fc333447-4e74-4dd9-aa6b-a9db68e0a537'
where key = 'customer_portal'
	and reference_project_id is null
	and exists (select 1 from public.projects where id = 'fc333447-4e74-4dd9-aa6b-a9db68e0a537');

commit;

notify pgrst, 'reload schema';
