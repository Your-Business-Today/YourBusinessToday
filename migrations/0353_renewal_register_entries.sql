-- 0353: the register of everything that expires, ours and our partners'.
--
-- renewal_register_entries holds one row per thing that lapses on a day:
-- insurance, an accreditation, a membership, a vehicle's tax or MOT, or a
-- software subscription. Each says whose it is (ours, or a named supplier's),
-- the day it expires, who owns keeping it up to date, and the organisation
-- document that evidences it, where one is kept. The supplier is a name typed
-- here, because Books, which keeps suppliers, may be off.
--
-- That organisation's people read the rows, once Deadlines is on, by the one
-- module rule. No policy lets the app write: the site writes through the
-- service role after its own check. Adds only: one new table and its rule.

begin;

set local lock_timeout = '5s';
set local statement_timeout = '1min';

create table if not exists public.renewal_register_entries (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	kind text not null check (kind in ('insurance', 'accreditation', 'membership', 'vehicle_tax', 'mot', 'software_subscription')),
	title text not null check (char_length(title) between 1 and 160),
	holder text not null check (holder in ('ours', 'supplier')),
	supplier_name text not null default '' check (char_length(supplier_name) <= 160),
	expires_on date not null,
	owner_account_id uuid references auth.users (id) on delete set null,
	document_id uuid references public.project_documents (id) on delete set null,
	created_by uuid references auth.users (id) on delete set null,
	created_at timestamptz not null default now(),
	constraint renewal_register_entries_supplier_named check ((holder = 'ours') = (supplier_name = ''))
);

create index if not exists renewal_register_entries_by_expiry on public.renewal_register_entries (organisation_id, expires_on);

alter table public.renewal_register_entries enable row level security;

drop policy if exists "people read the renewals register of their organisations" on public.renewal_register_entries;
create policy "people read the renewals register of their organisations" on public.renewal_register_entries
	for select using (public.can_use_organisation_module(organisation_id, 'deadlines'));

commit;

notify pgrst, 'reload schema';
