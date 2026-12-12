-- 0361: absence on the staff register, kept beside holiday: sickness, compassionate, unpaid or other leave, with its
-- days, whether sickness was self-certified and the fit note kept on the record where it runs past seven days.
--
-- Story: "as a director, I want everyone who works for the company on one register with their holiday, so that
-- nobody keeps a spreadsheet" (James, 8 Dec 2026). Chunk 3: calendar, balances and absence.
--
--   staff_absences          one spell of absence: its kind, first and last day, the days it counts, whether
--                           sickness was self-certified, and the fit note on the record that covers it. No reason
--                           in words is kept: health details wait on the owner's decision about special category data.
--   staff_absence_removals  an absence recorded by mistake, taken off with who and why; the row itself stays.
--
-- Rows are never updated or deleted. They are read by the staff read rule of 0354 (can_read_staff_member). No policy
-- lets the app write: the site and the connector write through the service role after their own check. The lists and
-- lengths mirror src/lib/data/staff/absence/absenceRules.ts.
--
-- Adds only: two new tables and their rules. Safe to re-run.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

create table if not exists public.staff_absences (
	id uuid primary key default gen_random_uuid(),
	staff_member_id uuid not null references public.staff_members (id) on delete restrict,
	kind text not null check (kind in ('sickness', 'compassionate', 'unpaid', 'other')),
	first_day date not null,
	last_day date not null,
	days_counted numeric(4, 1) not null check (days_counted between 0 and 366),
	is_self_certified boolean not null default false,
	fit_note_document_id uuid references public.staff_documents (id) on delete restrict,
	recorded_by uuid references auth.users (id) on delete set null,
	recorded_at timestamptz not null default now(),
	check (last_day >= first_day)
);

create index if not exists staff_absences_by_member on public.staff_absences (staff_member_id, first_day);

create table if not exists public.staff_absence_removals (
	id uuid primary key default gen_random_uuid(),
	absence_id uuid not null references public.staff_absences (id) on delete restrict,
	reason text not null check (char_length(reason) between 1 and 500),
	removed_by uuid references auth.users (id) on delete set null,
	removed_at timestamptz not null default now()
);

create index if not exists staff_absence_removals_by_absence on public.staff_absence_removals (absence_id);

alter table public.staff_absences enable row level security;
alter table public.staff_absence_removals enable row level security;

drop policy if exists "the right people read a person's absence" on public.staff_absences;
create policy "the right people read a person's absence" on public.staff_absences
	for select using (public.can_read_staff_member(staff_member_id));

drop policy if exists "the right people read an absence taken off" on public.staff_absence_removals;
create policy "the right people read an absence taken off" on public.staff_absence_removals
	for select using (
		exists (
			select 1 from public.staff_absences
			where staff_absences.id = staff_absence_removals.absence_id
				and public.can_read_staff_member(staff_absences.staff_member_id)
		)
	);

commit;

notify pgrst, 'reload schema';
