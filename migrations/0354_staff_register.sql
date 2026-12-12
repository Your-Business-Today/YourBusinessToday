-- 0354: Staff joins the modules an administrator switches on for an organisation, and the
-- organisation keeps a register of everyone who works for it.
--
-- Story: "as a director, I want everyone who works for the company on one register with their
-- holiday, so that nobody keeps a spreadsheet" (James, 8 Dec 2026: "staff management (holiday,
-- payroll features)").
--
--   staff_members          one row per person on the register: the organisation, and their login
--                          where they have one. A person with no login is kept all the same.
--   staff_member_versions  everything the register says of them: name, role, kind of engagement,
--                          start and leaving dates, line manager, working pattern, emergency
--                          contact and right-to-work check. Each change is a new row and the
--                          latest is in force, so the rows are the record's history.
--   staff_documents        a person's files (contract, right to work, P45, P60, fit note, other),
--                          kept in the private staff-documents bucket and reached only through
--                          short signed links the site gives after its own check.
--
-- A staff record is personal data. can_read_staff_member is the read rule: Staff switched on, and
-- the reader is the person themselves, a sitting director of the organisation, or the person's
-- line manager. YBT staff are not let in by being staff. No policy lets the app write: the site
-- and the connector write through the service role after the same check. Leavers are dated,
-- never deleted, and nothing here deletes a row. The lists and lengths mirror
-- src/lib/data/staff/staffRules.ts.
--
-- Directors are the Boardroom's sitting directors. So that a company without the Boardroom can
-- have its directors named, staff may now name them while Staff or Boardroom is switched on.
--
-- Adds only: three new tables, their rules, a private bucket, a widened module check and a
-- widened naming rule. Safe to re-run.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

do $$
declare
	module_check record;
begin
	for module_check in
		select constraint_row.conname
		from pg_constraint constraint_row
		where constraint_row.conrelid = 'public.organisation_modules'::regclass
			and constraint_row.contype = 'c'
			and pg_get_constraintdef(constraint_row.oid) like '%module%'
	loop
		execute format('alter table public.organisation_modules drop constraint %I', module_check.conname);
	end loop;
end
$$;

alter table public.organisation_modules
	add constraint organisation_modules_module_check
	check (module in ('books', 'brand', 'business_brain', 'boardroom', 'sales', 'news', 'chat', 'deadlines', 'staff'));

create table if not exists public.staff_members (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	account_id uuid references auth.users (id) on delete set null,
	added_by uuid references auth.users (id) on delete set null,
	added_at timestamptz not null default now()
);

create unique index if not exists staff_members_one_record_per_login
	on public.staff_members (organisation_id, account_id)
	where account_id is not null;

create table if not exists public.staff_member_versions (
	id uuid primary key default gen_random_uuid(),
	staff_member_id uuid not null references public.staff_members (id) on delete restrict,
	full_name text not null check (char_length(full_name) between 1 and 200),
	job_title text not null default '' check (char_length(job_title) <= 120),
	engagement text not null check (engagement in ('employee', 'worker', 'contractor', 'apprentice', 'office_holder')),
	start_date date not null,
	leaving_date date check (leaving_date is null or leaving_date >= start_date),
	line_manager_id uuid references public.staff_members (id) on delete restrict,
	working_days_per_week numeric(2, 1) not null check (working_days_per_week between 0.5 and 7),
	hours_per_week numeric(4, 1) not null check (hours_per_week between 0 and 168),
	emergency_contact_name text not null default '' check (char_length(emergency_contact_name) <= 120),
	emergency_contact_relationship text not null default '' check (char_length(emergency_contact_relationship) <= 120),
	emergency_contact_phone text not null default '' check (char_length(emergency_contact_phone) <= 40),
	right_to_work_checked_on date,
	right_to_work_expires_on date,
	saved_by uuid references auth.users (id) on delete set null,
	saved_at timestamptz not null default now(),
	check (line_manager_id is distinct from staff_member_id)
);

create index if not exists staff_member_versions_latest
	on public.staff_member_versions (staff_member_id, saved_at desc);

create table if not exists public.staff_documents (
	id uuid primary key default gen_random_uuid(),
	staff_member_id uuid not null references public.staff_members (id) on delete restrict,
	kind text not null check (kind in ('contract', 'right_to_work', 'p45', 'p60', 'fit_note', 'other')),
	title text not null check (char_length(title) between 1 and 200),
	filename text not null check (char_length(filename) between 1 and 255),
	mime_type text not null check (char_length(mime_type) <= 255),
	storage_path text not null unique,
	byte_count bigint,
	expires_at timestamptz not null,
	recorded_at timestamptz,
	added_by uuid references auth.users (id) on delete set null,
	added_at timestamptz not null default now()
);

create index if not exists staff_documents_by_member on public.staff_documents (staff_member_id, added_at desc);

create or replace function public.is_sitting_director(organisation uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
	select exists (
		select 1 from public.boardroom_directors
		join public.organisation_members
			on organisation_members.organisation_id = boardroom_directors.organisation_id
			and organisation_members.account_id = boardroom_directors.account_id
		where boardroom_directors.organisation_id = organisation
			and boardroom_directors.account_id = auth.uid()
			and boardroom_directors.stood_down_at is null
	);
$$;

create or replace function public.is_line_manager_of_staff_member(member uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
	select exists (
		select 1 from public.staff_members manager
		where manager.account_id = auth.uid()
			and manager.id = (
				select version.line_manager_id from public.staff_member_versions version
				where version.staff_member_id = member
				order by version.saved_at desc
				limit 1
			)
	);
$$;

create or replace function public.can_read_staff_member(member uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
	select exists (
		select 1 from public.staff_members
		where staff_members.id = member
			and public.can_use_organisation_module(staff_members.organisation_id, 'staff')
			and (
				staff_members.account_id = auth.uid()
				or public.is_sitting_director(staff_members.organisation_id)
				or public.is_line_manager_of_staff_member(staff_members.id)
			)
	);
$$;

alter table public.staff_members enable row level security;
alter table public.staff_member_versions enable row level security;
alter table public.staff_documents enable row level security;

drop policy if exists "the right people read a staff record" on public.staff_members;
create policy "the right people read a staff record" on public.staff_members
	for select using (public.can_read_staff_member(id));

drop policy if exists "the right people read a staff record's history" on public.staff_member_versions;
create policy "the right people read a staff record's history" on public.staff_member_versions
	for select using (public.can_read_staff_member(staff_member_id));

drop policy if exists "the right people read a staff record's documents" on public.staff_documents;
create policy "the right people read a staff record's documents" on public.staff_documents
	for select using (public.can_read_staff_member(staff_member_id));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('staff-documents', 'staff-documents', false, 26214400,
	array['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain', 'image/png', 'image/jpeg', 'image/webp', 'image/heic'])
on conflict (id) do nothing;

drop policy if exists "staff name directors from the organisation's people" on public.boardroom_directors;
create policy "staff name directors from the organisation's people" on public.boardroom_directors
	for insert with check (
		public.is_project_manager()
		and stood_down_at is null
		and (
			public.can_use_organisation_module(organisation_id, 'boardroom')
			or public.can_use_organisation_module(organisation_id, 'staff')
		)
		and exists (
			select 1 from public.organisation_members
			where organisation_members.organisation_id = boardroom_directors.organisation_id
				and organisation_members.account_id = boardroom_directors.account_id
		)
	);

commit;

notify pgrst, 'reload schema';
