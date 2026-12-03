-- 0311: network connections — who a person or an organisation is connected to, how and
-- since when, each read from a screenshot (0308's captures).
--
-- Asked for by James, 3 Dec 2026 (story 8c7294ae, piece ff976f9e). One table links any
-- person or network organisation (0310) to any other: worked together, mutual contact,
-- recommended, studied together, same body, client of, supplier of, partner of. Each end is
-- a person or an organisation, never both. A connection goes with its capture.
--
-- YBT's own people are marked on the People register by the staff account they are
-- (staff_profile_id), so a route can start from one of them. People met only through a
-- network are added with a lead source of their own, 'network'; they have no next step and
-- sit on no company, so the daily run never approaches them.
--
-- Staff read and write these as they do people. One new table, one new column and one
-- wider check; no existing row is changed. Additive and safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.people add column if not exists staff_profile_id uuid
	references public.profiles (id) on delete set null;
create unique index if not exists people_one_per_staff_profile
	on public.people (staff_profile_id) where staff_profile_id is not null;

alter table public.people drop constraint if exists people_lead_source_check;
alter table public.people add constraint people_lead_source_check
	check (lead_source in ('staff', 'website', 'research', 'companies_house', 'sighting', 'food_hygiene', 'places_dataset', 'sign_up', 'network'));

create table if not exists public.network_connections (
	id uuid primary key default gen_random_uuid(),
	from_person_id uuid references public.people (id) on delete cascade,
	from_network_organisation_id uuid references public.network_organisations (id) on delete cascade,
	to_person_id uuid references public.people (id) on delete cascade,
	to_network_organisation_id uuid references public.network_organisations (id) on delete cascade,
	how text not null,
	since text,
	capture_id uuid not null references public.prospect_captures (id) on delete cascade,
	created_at timestamptz not null default now()
);

alter table public.network_connections drop constraint if exists network_connections_one_from;
alter table public.network_connections add constraint network_connections_one_from
	check ((from_person_id is null) <> (from_network_organisation_id is null));
alter table public.network_connections drop constraint if exists network_connections_one_to;
alter table public.network_connections add constraint network_connections_one_to
	check ((to_person_id is null) <> (to_network_organisation_id is null));
alter table public.network_connections drop constraint if exists network_connections_not_to_itself;
alter table public.network_connections add constraint network_connections_not_to_itself
	check (from_person_id is distinct from to_person_id or from_person_id is null);
alter table public.network_connections drop constraint if exists network_connections_how;
alter table public.network_connections add constraint network_connections_how
	check (how in ('worked_together', 'mutual_contact', 'recommended', 'studied_together', 'same_body', 'client_of', 'supplier_of', 'partner_of'));
alter table public.network_connections drop constraint if exists network_connections_since_shape;
alter table public.network_connections add constraint network_connections_since_shape
	check (since is null or since ~ '^[0-9]{4}(-(0[1-9]|1[0-2]))?$');

create index if not exists network_connections_from_person on public.network_connections (from_person_id);
create index if not exists network_connections_to_person on public.network_connections (to_person_id);
create index if not exists network_connections_from_organisation on public.network_connections (from_network_organisation_id);
create index if not exists network_connections_to_organisation on public.network_connections (to_network_organisation_id);
create index if not exists network_connections_capture on public.network_connections (capture_id);

alter table public.network_connections enable row level security;

drop policy if exists "project managers manage network connections" on public.network_connections;
create policy "project managers manage network connections" on public.network_connections
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
