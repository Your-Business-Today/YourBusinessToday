-- 0356: a company keeps its own contract positions, and a review says which it was read against.
--
-- James, 8 Dec 2026: "document review (contracts eg)". A director wants a contract read
-- against what the company will and will not agree to, before they sign it.
--
--   contract_positions            the company's stance on each topic a contract covers,
--                                 in its own order: the topic, what it wants, and what
--                                 it would accept at a push.
--   document_reviews.positions_used   the positions as they stood when the review was
--                                 written, kept with the review so it can always be read
--                                 against what it was measured by, even after they change.
--   document_reviews.reviewed_with    which review steps the person's Claude followed.
--
-- Who reaches a company's positions is who reaches the company (can_reach_organisation, 0075).
--
-- Additive and safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.contract_positions (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	position integer not null check (position between 1 and 100),
	topic text not null check (char_length(topic) between 1 and 200),
	stance text not null check (char_length(stance) between 1 and 4000),
	fallback text check (char_length(fallback) between 1 and 2000),
	created_by uuid references auth.users (id) on delete set null,
	created_at timestamptz not null default now(),
	updated_at timestamptz not null default now()
);

create index if not exists contract_positions_by_organisation
	on public.contract_positions (organisation_id, position);

alter table public.contract_positions enable row level security;

drop policy if exists "people on a company see its contract positions" on public.contract_positions;
create policy "people on a company see its contract positions" on public.contract_positions
	for select using (coalesce(public.can_reach_organisation(organisation_id), false));

drop policy if exists "people on a company add its contract positions" on public.contract_positions;
create policy "people on a company add its contract positions" on public.contract_positions
	for insert with check (coalesce(public.can_reach_organisation(organisation_id), false) and created_by = auth.uid());

drop policy if exists "people on a company change its contract positions" on public.contract_positions;
create policy "people on a company change its contract positions" on public.contract_positions
	for update using (coalesce(public.can_reach_organisation(organisation_id), false))
	with check (coalesce(public.can_reach_organisation(organisation_id), false));

drop policy if exists "people on a company take off its contract positions" on public.contract_positions;
create policy "people on a company take off its contract positions" on public.contract_positions
	for delete using (coalesce(public.can_reach_organisation(organisation_id), false));

alter table public.document_reviews
	add column if not exists positions_used jsonb check (jsonb_typeof(positions_used) = 'array');

alter table public.document_reviews
	add column if not exists reviewed_with text check (char_length(reviewed_with) between 1 and 200);

commit;

notify pgrst, 'reload schema';
