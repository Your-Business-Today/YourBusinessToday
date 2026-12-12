-- 0358: each person on the Staff register has a holiday allowance for the leave year, asks for days
-- off, and their approver approves or refuses.
--
-- Story: "as a director, I want everyone who works for the company on one register with their
-- holiday, so that nobody keeps a spreadsheet" (James, 8 Dec 2026). Chunk 2: allowances and requests.
--
--   staff_member_versions.working_weekdays  the days of the week a person works, Monday 1 to
--                          Sunday 7, so a request counts only their own working days. Records
--                          saved before this column read as Monday to Friday.
--   staff_leave_settings   how an organisation counts holiday: the day its leave year starts, the
--                          allowance of someone working five days a week, whether bank holidays
--                          come out of it or on top, and the most days carried into the next year.
--                          Each change is a new row; the latest is in force.
--   staff_leave_allowances a director's own allowance for one person in one leave year, with the
--                          reason, in place of the pro-rata one the site works out. Latest in force.
--   staff_leave_requests   days off asked for: the first and last day, whether it is a whole day or
--                          a morning or afternoon, the days it counts and who asked.
--   staff_leave_decisions  what became of a request: approved, refused, withdrawn by its person or
--                          cancelled by an approver, with who and why. The latest is in force; a
--                          request with none waits for its approver.
--
-- Rows are never updated or deleted, so the history is the record. They are read by the staff read
-- rule of 0354 (can_read_staff_member), and settings by anyone who reaches the organisation's Staff
-- module. No policy lets the app write: the site and the connector write through the service role
-- after their own check. The lists and lengths mirror src/lib/data/staff/leave/leaveRules.ts.
--
-- Adds only: one column with a default, four new tables and their rules. Safe to re-run.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

alter table public.staff_member_versions
	add column if not exists working_weekdays smallint[] not null default '{1,2,3,4,5}'
	check (working_weekdays <@ array[1, 2, 3, 4, 5, 6, 7]::smallint[] and cardinality(working_weekdays) between 1 and 7);

create table if not exists public.staff_leave_settings (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	leave_year_start_month smallint not null check (leave_year_start_month between 1 and 12),
	leave_year_start_day smallint not null check (leave_year_start_day between 1 and 28),
	full_time_allowance_days numeric(4, 1) not null check (full_time_allowance_days between 0 and 100),
	are_bank_holidays_included boolean not null,
	most_days_carried_over numeric(4, 1) not null check (most_days_carried_over between 0 and 100),
	set_by uuid references auth.users (id) on delete set null,
	set_at timestamptz not null default now()
);

create index if not exists staff_leave_settings_latest on public.staff_leave_settings (organisation_id, set_at desc);

create table if not exists public.staff_leave_allowances (
	id uuid primary key default gen_random_uuid(),
	staff_member_id uuid not null references public.staff_members (id) on delete restrict,
	leave_year_start date not null,
	allowance_days numeric(4, 1) not null check (allowance_days between 0 and 100),
	reason text not null check (char_length(reason) between 1 and 500),
	set_by uuid references auth.users (id) on delete set null,
	set_at timestamptz not null default now()
);

create index if not exists staff_leave_allowances_latest
	on public.staff_leave_allowances (staff_member_id, leave_year_start, set_at desc);

create table if not exists public.staff_leave_requests (
	id uuid primary key default gen_random_uuid(),
	staff_member_id uuid not null references public.staff_members (id) on delete restrict,
	first_day date not null,
	last_day date not null,
	day_part text not null check (day_part in ('whole', 'morning', 'afternoon')),
	days_counted numeric(4, 1) not null check (days_counted between 0.5 and 100),
	note text not null default '' check (char_length(note) <= 500),
	requested_by uuid references auth.users (id) on delete set null,
	requested_at timestamptz not null default now(),
	check (last_day >= first_day),
	check (day_part = 'whole' or first_day = last_day)
);

create index if not exists staff_leave_requests_by_member on public.staff_leave_requests (staff_member_id, first_day);

create table if not exists public.staff_leave_decisions (
	id uuid primary key default gen_random_uuid(),
	leave_request_id uuid not null references public.staff_leave_requests (id) on delete restrict,
	decision text not null check (decision in ('approved', 'refused', 'withdrawn', 'cancelled')),
	reason text not null default '' check (char_length(reason) <= 500),
	decided_by uuid references auth.users (id) on delete set null,
	decided_at timestamptz not null default now()
);

create index if not exists staff_leave_decisions_latest on public.staff_leave_decisions (leave_request_id, decided_at desc);

alter table public.staff_leave_settings enable row level security;
alter table public.staff_leave_allowances enable row level security;
alter table public.staff_leave_requests enable row level security;
alter table public.staff_leave_decisions enable row level security;

drop policy if exists "people on an organisation read how it counts holiday" on public.staff_leave_settings;
create policy "people on an organisation read how it counts holiday" on public.staff_leave_settings
	for select using (public.can_use_organisation_module(organisation_id, 'staff'));

drop policy if exists "the right people read a person's allowance" on public.staff_leave_allowances;
create policy "the right people read a person's allowance" on public.staff_leave_allowances
	for select using (public.can_read_staff_member(staff_member_id));

drop policy if exists "the right people read a person's leave" on public.staff_leave_requests;
create policy "the right people read a person's leave" on public.staff_leave_requests
	for select using (public.can_read_staff_member(staff_member_id));

drop policy if exists "the right people read what became of a person's leave" on public.staff_leave_decisions;
create policy "the right people read what became of a person's leave" on public.staff_leave_decisions
	for select using (
		exists (
			select 1 from public.staff_leave_requests
			where staff_leave_requests.id = staff_leave_decisions.leave_request_id
				and public.can_read_staff_member(staff_leave_requests.staff_member_id)
		)
	);

commit;

notify pgrst, 'reload schema';
