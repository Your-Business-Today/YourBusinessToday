-- 0519: a line's receptionist passes a caller to a named person, in the hours set for that person.
--
-- Task "Calls passed on" (8fbf7870, step 4 of story f632e300; agreed with James, 17 and 18 Dec 2026).
--
--   phone_line_put_throughs.passed_on_from, passed_on_until, is_passed_on_every_day
--                              the hours the receptionist may ring someone in, UK time: Monday to Friday and not on
--                              bank holidays, unless every day. None held means it only takes messages for them.
--   phone_line_pass_ons        one row per call the receptionist passed on: who was rung and how it ended. One call is
--                              passed on once. Written by the server alone and deleted with the calls, after 365 days.
--
-- Only the people on the line's company read who a call was passed to, as they alone read its calls.
--
-- Additive and safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.phone_line_put_throughs
	add column if not exists passed_on_from time,
	add column if not exists passed_on_until time,
	add column if not exists is_passed_on_every_day boolean not null default false;

alter table public.phone_line_put_throughs drop constraint if exists phone_line_put_throughs_passed_on_hours;
alter table public.phone_line_put_throughs add constraint phone_line_put_throughs_passed_on_hours
	check (
		(passed_on_from is null and passed_on_until is null and not is_passed_on_every_day)
		or (passed_on_from is not null and passed_on_until is not null and passed_on_from < passed_on_until)
	);

create table if not exists public.phone_line_pass_ons (
	agent_call_id text primary key check (char_length(agent_call_id) between 1 and 64),
	phone_line_id uuid not null references public.phone_lines (id) on delete cascade,
	call_sid text not null unique check (char_length(call_sid) between 1 and 64),
	person_name text not null check (char_length(person_name) between 1 and 120),
	passed_at timestamptz not null default now(),
	outcome text check (outcome in ('answered', 'missed', 'caller_hung_up', 'not_rung')),
	answered_seconds integer check (answered_seconds >= 0)
);

create index if not exists phone_line_pass_ons_by_line on public.phone_line_pass_ons (phone_line_id, passed_at desc);
create index if not exists phone_line_pass_ons_by_age on public.phone_line_pass_ons (passed_at);

alter table public.phone_line_pass_ons enable row level security;

drop policy if exists "people on the line's company read its passed on calls" on public.phone_line_pass_ons;
create policy "people on the line's company read its passed on calls" on public.phone_line_pass_ons
	for select using (
		exists (
			select 1 from public.phone_lines
			where phone_lines.id = phone_line_pass_ons.phone_line_id
				and public.is_organisation_member(phone_lines.organisation_id)
		)
	);

commit;

notify pgrst, 'reload schema';
