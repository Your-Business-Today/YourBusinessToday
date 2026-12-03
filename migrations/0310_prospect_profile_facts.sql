-- 0310: prospect profile facts — what a staff member's Claude reads from a screenshot of
-- someone's profile (0308's captures), kept on the person, each fact pointing at the
-- capture it came from.
--
-- Asked for by James, 3 Dec 2026 (story 8c7294ae, piece 7c4443c3). Business capacity only:
-- nothing about health, politics, religion, union membership, family or private life, and
-- no profile photo. The person gains a headline, a location and an about, with the capture
-- they were read from. Positions are the jobs, board seats, education, memberships and
-- volunteering they hold or held, at an organisation; credentials are their
-- qualifications, skills, languages, awards and talks. Network organisations are the
-- places named that are not already somewhere else: a past employer, a school, a trade
-- body. One is matched to a lead (client_id) or a Companies House company (company_number)
-- where it is one, so no company is kept twice. A month is written YYYY-MM, a year YYYY,
-- as the profile gives it. A fact goes with its capture: deleting the capture deletes it.
--
-- Staff read and write these as they do people; the connector writes through the service
-- role. Three new tables and four new columns on people; no existing row is changed.
-- Additive and safe to re-run.

begin;

set local lock_timeout = '10s';

alter table public.people add column if not exists headline text;
alter table public.people add column if not exists location text;
alter table public.people add column if not exists about text;
alter table public.people add column if not exists profile_capture_id uuid
	references public.prospect_captures (id) on delete set null;

alter table public.people drop constraint if exists people_headline_length;
alter table public.people add constraint people_headline_length
	check (headline is null or char_length(headline) between 1 and 220);
alter table public.people drop constraint if exists people_location_length;
alter table public.people add constraint people_location_length
	check (location is null or char_length(location) between 1 and 100);
alter table public.people drop constraint if exists people_about_length;
alter table public.people add constraint people_about_length
	check (about is null or char_length(about) between 1 and 2600);

create table if not exists public.network_organisations (
	id uuid primary key default gen_random_uuid(),
	name text not null,
	kind text not null,
	client_id uuid references public.clients (id) on delete set null,
	company_number text,
	capture_id uuid references public.prospect_captures (id) on delete set null,
	created_at timestamptz not null default now()
);

alter table public.network_organisations drop constraint if exists network_organisations_name_length;
alter table public.network_organisations add constraint network_organisations_name_length
	check (char_length(name) between 1 and 200);
alter table public.network_organisations drop constraint if exists network_organisations_kind;
alter table public.network_organisations add constraint network_organisations_kind
	check (kind in ('company', 'school', 'trade_body', 'charity', 'public_body', 'other'));
alter table public.network_organisations drop constraint if exists network_organisations_company_number_shape;
alter table public.network_organisations add constraint network_organisations_company_number_shape
	check (company_number is null or company_number ~ '^[A-Z0-9]{8}$');

create unique index if not exists network_organisations_one_per_lead
	on public.network_organisations (client_id) where client_id is not null;
create unique index if not exists network_organisations_one_per_company
	on public.network_organisations (company_number) where company_number is not null;
create index if not exists network_organisations_name on public.network_organisations (lower(name));

create table if not exists public.person_positions (
	id uuid primary key default gen_random_uuid(),
	person_id uuid not null references public.people (id) on delete cascade,
	network_organisation_id uuid not null references public.network_organisations (id) on delete cascade,
	kind text not null,
	title text,
	started_on text,
	ended_on text,
	is_current boolean not null default false,
	capture_id uuid not null references public.prospect_captures (id) on delete cascade,
	created_at timestamptz not null default now()
);

alter table public.person_positions drop constraint if exists person_positions_kind;
alter table public.person_positions add constraint person_positions_kind
	check (kind in ('job', 'board_seat', 'education', 'membership', 'volunteering'));
alter table public.person_positions drop constraint if exists person_positions_title_length;
alter table public.person_positions add constraint person_positions_title_length
	check (title is null or char_length(title) between 1 and 200);
alter table public.person_positions drop constraint if exists person_positions_dates_shape;
alter table public.person_positions add constraint person_positions_dates_shape
	check (
		(started_on is null or started_on ~ '^[0-9]{4}(-(0[1-9]|1[0-2]))?$')
		and (ended_on is null or ended_on ~ '^[0-9]{4}(-(0[1-9]|1[0-2]))?$')
	);

create index if not exists person_positions_person on public.person_positions (person_id);
create index if not exists person_positions_organisation on public.person_positions (network_organisation_id);
create index if not exists person_positions_capture on public.person_positions (capture_id);

create table if not exists public.person_credentials (
	id uuid primary key default gen_random_uuid(),
	person_id uuid not null references public.people (id) on delete cascade,
	kind text not null,
	label text not null,
	detail text,
	awarded_on text,
	capture_id uuid not null references public.prospect_captures (id) on delete cascade,
	created_at timestamptz not null default now()
);

alter table public.person_credentials drop constraint if exists person_credentials_kind;
alter table public.person_credentials add constraint person_credentials_kind
	check (kind in ('qualification', 'skill', 'language', 'award', 'talk'));
alter table public.person_credentials drop constraint if exists person_credentials_label_length;
alter table public.person_credentials add constraint person_credentials_label_length
	check (char_length(label) between 1 and 200);
alter table public.person_credentials drop constraint if exists person_credentials_detail_length;
alter table public.person_credentials add constraint person_credentials_detail_length
	check (detail is null or char_length(detail) between 1 and 500);
alter table public.person_credentials drop constraint if exists person_credentials_awarded_on_shape;
alter table public.person_credentials add constraint person_credentials_awarded_on_shape
	check (awarded_on is null or awarded_on ~ '^[0-9]{4}(-(0[1-9]|1[0-2]))?$');

create index if not exists person_credentials_person on public.person_credentials (person_id);
create index if not exists person_credentials_capture on public.person_credentials (capture_id);

alter table public.network_organisations enable row level security;
alter table public.person_positions enable row level security;
alter table public.person_credentials enable row level security;

drop policy if exists "project managers manage network organisations" on public.network_organisations;
create policy "project managers manage network organisations" on public.network_organisations
	for all using (public.is_project_manager()) with check (public.is_project_manager());
drop policy if exists "project managers manage person positions" on public.person_positions;
create policy "project managers manage person positions" on public.person_positions
	for all using (public.is_project_manager()) with check (public.is_project_manager());
drop policy if exists "project managers manage person credentials" on public.person_credentials;
create policy "project managers manage person credentials" on public.person_credentials
	for all using (public.is_project_manager()) with check (public.is_project_manager());

commit;

notify pgrst, 'reload schema';
