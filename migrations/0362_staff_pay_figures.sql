-- 0362: each staff pay period kept in YBT: the figures filed for each person, approved by a director, and the
-- payroll report they came from kept on the period as its source file.
--
-- Story: "as a director, I want each staff pay run kept in YBT with its payslips and its journal, so that pay is in
-- the accounts and the cashflow without retyping" (James, 8 Dec 2026). Chunk 4: staff pay figures filed and approved.
-- YBT keeps the pay run; it files nothing with HMRC.
--
--   staff_pay_periods         one pay period of an organisation: its first and last day and the day it is paid.
--   staff_pay_figure_versions one filing of the period's figures. A correction is a new version, never an edit.
--   staff_pay_lines           one person's figures in a version: gross, PAYE, employee and employer NI, employee and
--                             employer pension, student loan, other deductions and net, net always gross less
--                             the employee's deductions.
--   staff_pay_approvals       a director's approval of one version; a version is approved once.
--   staff_pay_reports         the payroll report a period's figures came from, kept in the private staff-pay-reports
--                             bucket and reached only through short signed links.
--
-- Pay is read by the organisation's sitting directors alone (can_read_staff_pay). No policy lets the app write: the
-- site and the connector write through the service role after their own check. Rows are never updated, except a
-- report's arrival, and never deleted. The limits mirror src/lib/data/staff/pay/payRules.ts.
--
-- Adds only: five new tables, a read rule and a private bucket. Safe to re-run.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

create table if not exists public.staff_pay_periods (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	first_day date not null,
	last_day date not null,
	pay_day date not null,
	opened_by uuid references auth.users (id) on delete set null,
	opened_at timestamptz not null default now(),
	check (last_day >= first_day),
	unique (organisation_id, first_day, last_day)
);

create table if not exists public.staff_pay_figure_versions (
	id uuid primary key default gen_random_uuid(),
	pay_period_id uuid not null references public.staff_pay_periods (id) on delete restrict,
	version_number integer not null check (version_number between 1 and 1000),
	note text not null default '' check (char_length(note) <= 500),
	filed_by uuid references auth.users (id) on delete set null,
	filed_at timestamptz not null default now(),
	unique (pay_period_id, version_number)
);

create table if not exists public.staff_pay_lines (
	id uuid primary key default gen_random_uuid(),
	version_id uuid not null references public.staff_pay_figure_versions (id) on delete restrict,
	staff_member_id uuid not null references public.staff_members (id) on delete restrict,
	gross numeric(12, 2) not null check (gross between 0 and 9999999999.99),
	paye numeric(12, 2) not null check (paye between -9999999999.99 and 9999999999.99),
	employee_ni numeric(12, 2) not null check (employee_ni between 0 and 9999999999.99),
	employer_ni numeric(12, 2) not null check (employer_ni between 0 and 9999999999.99),
	employee_pension numeric(12, 2) not null check (employee_pension between 0 and 9999999999.99),
	employer_pension numeric(12, 2) not null check (employer_pension between 0 and 9999999999.99),
	student_loan numeric(12, 2) not null check (student_loan between 0 and 9999999999.99),
	other_deductions numeric(12, 2) not null check (other_deductions between 0 and 9999999999.99),
	net numeric(12, 2) not null check (net between -9999999999.99 and 9999999999.99),
	check (net = gross - paye - employee_ni - employee_pension - student_loan - other_deductions),
	unique (version_id, staff_member_id)
);

create table if not exists public.staff_pay_approvals (
	id uuid primary key default gen_random_uuid(),
	version_id uuid not null unique references public.staff_pay_figure_versions (id) on delete restrict,
	approved_by uuid references auth.users (id) on delete set null,
	approved_at timestamptz not null default now()
);

create table if not exists public.staff_pay_reports (
	id uuid primary key default gen_random_uuid(),
	pay_period_id uuid not null references public.staff_pay_periods (id) on delete restrict,
	filename text not null check (char_length(filename) between 1 and 255),
	mime_type text not null check (char_length(mime_type) <= 255),
	storage_path text not null unique,
	byte_count bigint,
	expires_at timestamptz not null,
	recorded_at timestamptz,
	added_by uuid references auth.users (id) on delete set null,
	added_at timestamptz not null default now()
);

create index if not exists staff_pay_figure_versions_by_period on public.staff_pay_figure_versions (pay_period_id, version_number);
create index if not exists staff_pay_lines_by_version on public.staff_pay_lines (version_id);
create index if not exists staff_pay_reports_by_period on public.staff_pay_reports (pay_period_id, added_at desc);

create or replace function public.can_read_staff_pay(organisation uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
	select public.can_use_organisation_module(organisation, 'staff') and public.is_sitting_director(organisation);
$$;

alter table public.staff_pay_periods enable row level security;
alter table public.staff_pay_figure_versions enable row level security;
alter table public.staff_pay_lines enable row level security;
alter table public.staff_pay_approvals enable row level security;
alter table public.staff_pay_reports enable row level security;

drop policy if exists "directors read their pay periods" on public.staff_pay_periods;
create policy "directors read their pay periods" on public.staff_pay_periods
	for select using (public.can_read_staff_pay(organisation_id));

drop policy if exists "directors read the figures filed" on public.staff_pay_figure_versions;
create policy "directors read the figures filed" on public.staff_pay_figure_versions
	for select using (
		exists (
			select 1 from public.staff_pay_periods period
			where period.id = staff_pay_figure_versions.pay_period_id and public.can_read_staff_pay(period.organisation_id)
		)
	);

drop policy if exists "directors read each person's figures" on public.staff_pay_lines;
create policy "directors read each person's figures" on public.staff_pay_lines
	for select using (
		exists (
			select 1 from public.staff_pay_figure_versions version
			join public.staff_pay_periods period on period.id = version.pay_period_id
			where version.id = staff_pay_lines.version_id and public.can_read_staff_pay(period.organisation_id)
		)
	);

drop policy if exists "directors read the approvals" on public.staff_pay_approvals;
create policy "directors read the approvals" on public.staff_pay_approvals
	for select using (
		exists (
			select 1 from public.staff_pay_figure_versions version
			join public.staff_pay_periods period on period.id = version.pay_period_id
			where version.id = staff_pay_approvals.version_id and public.can_read_staff_pay(period.organisation_id)
		)
	);

drop policy if exists "directors read the payroll reports" on public.staff_pay_reports;
create policy "directors read the payroll reports" on public.staff_pay_reports
	for select using (
		exists (
			select 1 from public.staff_pay_periods period
			where period.id = staff_pay_reports.pay_period_id and public.can_read_staff_pay(period.organisation_id)
		)
	);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('staff-pay-reports', 'staff-pay-reports', false, 26214400,
	array['application/pdf', 'text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/plain'])
on conflict (id) do nothing;

commit;

notify pgrst, 'reload schema';
