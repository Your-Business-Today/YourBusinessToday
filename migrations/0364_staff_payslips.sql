-- 0364: each person's payslips, read by them from the approved pay figures, with the payslip PDF from the payroll
-- software kept beside them, and the record of each person told their payslip is ready.
--
-- Story: "as a director, I want each staff pay run kept in YBT with its payslips and its journal, so that pay is in
-- the accounts and the cashflow without retyping" (James, 8 Dec 2026). Chunk 5: payslips.
-- YBT keeps the payslips; it files nothing with HMRC.
--
--   staff_payslip_files    the payslip PDF the payroll software made for one person in one pay period, kept in the
--                          private staff-payslips bucket and reached only through short signed links. The newest
--                          that arrived is the one shown.
--   staff_payslip_notices  one person told that their payslip from one approved filing is ready; a person is told
--                          of a filing once.
--
-- A payslip is read by the person themselves, a leaver too while their login stays on the organisation, and by the
-- organisation's sitting directors (can_read_staff_payslip). A line manager does not read it. A person reads their own
-- line of an approved filing only. No policy lets the app write: the site and the connector write through the service
-- role after their own check. Rows are never updated, except a file's arrival, and never deleted. The limits mirror
-- src/lib/data/staff/payslips/payslipRules.ts.
--
-- Adds only: two new tables, a read rule, read policies and a private bucket. Safe to re-run.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

create table if not exists public.staff_payslip_files (
	id uuid primary key default gen_random_uuid(),
	pay_period_id uuid not null references public.staff_pay_periods (id) on delete restrict,
	staff_member_id uuid not null references public.staff_members (id) on delete restrict,
	filename text not null check (char_length(filename) between 1 and 255),
	mime_type text not null check (char_length(mime_type) <= 255),
	storage_path text not null unique,
	byte_count bigint,
	expires_at timestamptz not null,
	recorded_at timestamptz,
	added_by uuid references auth.users (id) on delete set null,
	added_at timestamptz not null default now()
);

create table if not exists public.staff_payslip_notices (
	id uuid primary key default gen_random_uuid(),
	pay_period_id uuid not null references public.staff_pay_periods (id) on delete restrict,
	version_id uuid not null references public.staff_pay_figure_versions (id) on delete restrict,
	staff_member_id uuid not null references public.staff_members (id) on delete restrict,
	sent_by uuid references auth.users (id) on delete set null,
	sent_at timestamptz not null default now(),
	unique (version_id, staff_member_id)
);

create index if not exists staff_payslip_files_by_person on public.staff_payslip_files (staff_member_id, pay_period_id, added_at desc);
create index if not exists staff_payslip_notices_by_period on public.staff_payslip_notices (pay_period_id);

create or replace function public.can_read_staff_payslip(member uuid)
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
			and (staff_members.account_id = auth.uid() or public.is_sitting_director(staff_members.organisation_id))
	);
$$;

alter table public.staff_payslip_files enable row level security;
alter table public.staff_payslip_notices enable row level security;

drop policy if exists "a person and directors read the payslip files" on public.staff_payslip_files;
create policy "a person and directors read the payslip files" on public.staff_payslip_files
	for select using (public.can_read_staff_payslip(staff_member_id));

drop policy if exists "a person and directors read who was told" on public.staff_payslip_notices;
create policy "a person and directors read who was told" on public.staff_payslip_notices
	for select using (public.can_read_staff_payslip(staff_member_id));

drop policy if exists "a person reads their own approved figures" on public.staff_pay_lines;
create policy "a person reads their own approved figures" on public.staff_pay_lines
	for select using (
		public.can_read_staff_payslip(staff_member_id)
		and exists (select 1 from public.staff_pay_approvals approval where approval.version_id = staff_pay_lines.version_id)
	);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('staff-payslips', 'staff-payslips', false, 10485760, array['application/pdf'])
on conflict (id) do nothing;

commit;

notify pgrst, 'reload schema';
