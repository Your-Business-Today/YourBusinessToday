-- 0357: the privacy notice, filled from what the organisation holds.
--
--   privacy_record_kinds          one row per kind of personal data record
--                                 the organisation says it keeps or not
--                                 (customers, staff, suppliers, job
--                                 applicants, website enquiries, marketing
--                                 contacts), with how long it keeps them and
--                                 whom it shares them with, in its words.
--   organisation_privacy_notices  which of the organisation's documents is its
--                                 privacy notice: each version kept is a
--                                 version of that document (0282).
--
-- The notice is filled by the site from these rows and the organisation's
-- details; no model writes it. That organisation's people read the rows, once
-- Deadlines is on, by the one module rule. No policy lets the app write: the
-- site writes through the service role after its own check. Adds only: two
-- tables and their rule.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

create table if not exists public.privacy_record_kinds (
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	record_kind text not null check (record_kind in ('customers', 'staff', 'suppliers', 'job_applicants', 'website_enquiries', 'marketing_contacts')),
	is_kept boolean not null default false,
	retention text not null default '' check (char_length(retention) <= 200),
	shared_with text not null default '' check (char_length(shared_with) <= 300),
	updated_by uuid references auth.users (id) on delete set null,
	updated_at timestamptz not null default now(),
	primary key (organisation_id, record_kind)
);

create table if not exists public.organisation_privacy_notices (
	organisation_id uuid primary key references public.organisations (id) on delete cascade,
	document_id uuid not null references public.project_documents (id) on delete cascade,
	created_at timestamptz not null default now()
);

alter table public.privacy_record_kinds enable row level security;
alter table public.organisation_privacy_notices enable row level security;

drop policy if exists "people read the record kinds of their organisations" on public.privacy_record_kinds;
create policy "people read the record kinds of their organisations" on public.privacy_record_kinds
	for select using (public.can_use_organisation_module(organisation_id, 'deadlines'));

drop policy if exists "people read the privacy notice of their organisations" on public.organisation_privacy_notices;
create policy "people read the privacy notice of their organisations" on public.organisation_privacy_notices
	for select using (public.can_use_organisation_module(organisation_id, 'deadlines'));

commit;

notify pgrst, 'reload schema';
