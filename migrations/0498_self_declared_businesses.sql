-- 0498: an account nobody invited opens one organisation for its own business, marked self-declared.
--
-- Task "An uninvited account opens its own business" (808e79fb, story F1, 17 Dec 2026): "Done when a new account
-- connects, accepts, and its Claude starts the onboarding run, and it can read no other business." One row is one
-- account's own business: the company it named on Companies House, who accepted the first terms for a business that
-- connects by itself and in which version, and the organisation opened for it. Until staff link the account to a lead
-- (linked_at), it reaches that organisation's brain, domain and workflow map and nothing else.
--
--   company_number   the Companies House number the account named; not checked as its own.
--   company_name     the name Companies House gave for that number when the organisation was opened.
--   terms_version    the version of the first terms accepted (selfConnectedFirstTermsVersion).
--   linked_at        when staff linked the account to a lead or let it in fully; null until then.
--
-- Additive and safe to re-run: a new table only, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.self_declared_businesses (
	account_id uuid primary key references auth.users (id) on delete cascade,
	organisation_id uuid not null unique references public.organisations (id) on delete cascade,
	company_number text not null check (company_number ~ '^[A-Z0-9]{8}$'),
	company_name text not null check (char_length(company_name) between 1 and 160),
	accepted_name text not null check (char_length(accepted_name) between 1 and 120),
	accepted_role text not null check (char_length(accepted_role) between 1 and 120),
	terms_version text not null check (char_length(terms_version) between 1 and 20),
	accepted_at timestamptz not null default now(),
	linked_at timestamptz,
	linked_by uuid references auth.users (id) on delete set null
);

create index if not exists self_declared_businesses_unlinked on public.self_declared_businesses (accepted_at) where linked_at is null;

alter table public.self_declared_businesses enable row level security;

drop policy if exists "an account reads its own business" on public.self_declared_businesses;
create policy "an account reads its own business" on public.self_declared_businesses
	for select using (account_id = auth.uid());

commit;

notify pgrst, 'reload schema';
