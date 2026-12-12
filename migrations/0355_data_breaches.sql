-- 0355: the breach log. A personal data breach is recorded with when it was
-- found, what happened and who is affected; the 72 hours for telling the ICO
-- run from when it was found (UK GDPR, Article 33(1)).
--
--   data_breaches             one row per breach, as it was first recorded.
--   data_breach_corrections   what was added to a breach later: a breach
--                             record is never rewritten, a correction is added.
--   data_breach_decisions     each decision to report it to the ICO or not,
--                             with the reason, and when the ICO was told; the
--                             latest is the one in force.
--
-- Each row names who wrote it, by account and by name as it stood, with no
-- foreign key to the account, so nothing is rewritten when an account goes.
-- Nothing in these tables is ever changed or deleted: a trigger refuses every
-- update and delete, the service's too, and an organisation that holds a
-- breach cannot be deleted from under it.
--
-- That organisation's people read the rows, once Deadlines is on, by the one
-- module rule. No policy lets the app write: the site writes through the
-- service role after its own check. Adds only: three tables, their rule and
-- their trigger. Safe to re-run.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

create table if not exists public.data_breaches (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	found_at timestamptz not null,
	what_happened text not null check (char_length(what_happened) between 1 and 5000),
	who_is_affected text not null check (char_length(who_is_affected) between 1 and 2000),
	recorded_by_account_id uuid not null,
	recorded_by_name text not null check (char_length(recorded_by_name) between 1 and 200),
	recorded_at timestamptz not null default now(),
	constraint data_breaches_found_before_recorded check (found_at <= recorded_at)
);

create index if not exists data_breaches_by_found on public.data_breaches (organisation_id, found_at desc);

create table if not exists public.data_breach_corrections (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	breach_id uuid not null references public.data_breaches (id) on delete restrict,
	correction text not null check (char_length(correction) between 1 and 5000),
	added_by_account_id uuid not null,
	added_by_name text not null check (char_length(added_by_name) between 1 and 200),
	added_at timestamptz not null default now()
);

create index if not exists data_breach_corrections_by_breach on public.data_breach_corrections (breach_id, added_at);

create table if not exists public.data_breach_decisions (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete restrict,
	breach_id uuid not null references public.data_breaches (id) on delete restrict,
	decision text not null check (decision in ('reported', 'not_reported')),
	reason text not null check (char_length(reason) between 1 and 2000),
	told_ico_at timestamptz,
	decided_by_account_id uuid not null,
	decided_by_name text not null check (char_length(decided_by_name) between 1 and 200),
	decided_at timestamptz not null default now(),
	constraint data_breach_decisions_told_when_reported check ((decision = 'reported') = (told_ico_at is not null))
);

create index if not exists data_breach_decisions_by_breach on public.data_breach_decisions (breach_id, decided_at);

alter table public.data_breaches enable row level security;
alter table public.data_breach_corrections enable row level security;
alter table public.data_breach_decisions enable row level security;

drop policy if exists "people read the breach log of their organisations" on public.data_breaches;
create policy "people read the breach log of their organisations" on public.data_breaches
	for select using (public.can_use_organisation_module(organisation_id, 'deadlines'));

drop policy if exists "people read the breach corrections of their organisations" on public.data_breach_corrections;
create policy "people read the breach corrections of their organisations" on public.data_breach_corrections
	for select using (public.can_use_organisation_module(organisation_id, 'deadlines'));

drop policy if exists "people read the breach decisions of their organisations" on public.data_breach_decisions;
create policy "people read the breach decisions of their organisations" on public.data_breach_decisions
	for select using (public.can_use_organisation_module(organisation_id, 'deadlines'));

create or replace function public.data_breach_record_never_changes()
returns trigger
language plpgsql
as $$
begin
	raise exception 'A breach record is kept as it was written and never changes: add a correction instead.' using errcode = '42501';
end;
$$;

drop trigger if exists data_breaches_never_change on public.data_breaches;
create trigger data_breaches_never_change
	before update or delete on public.data_breaches
	for each row execute function public.data_breach_record_never_changes();

drop trigger if exists data_breach_corrections_never_change on public.data_breach_corrections;
create trigger data_breach_corrections_never_change
	before update or delete on public.data_breach_corrections
	for each row execute function public.data_breach_record_never_changes();

drop trigger if exists data_breach_decisions_never_change on public.data_breach_decisions;
create trigger data_breach_decisions_never_change
	before update or delete on public.data_breach_decisions
	for each row execute function public.data_breach_record_never_changes();

commit;

notify pgrst, 'reload schema';
