-- 0497: an organisation's business profile, which other people's Claudes find by skill and place.
--
-- Task "A business profile a Claude can recommend" (0eb872c4, step 1 of the skill swap story, 17 Dec 2026). James:
-- "allow users to make a profile, their business profile, all their information that is publicly available through
-- ybt mcp, like i need a builder in london and it recommends based on skills". One row is one organisation's profile;
-- a manager edits it, and once published anyone signed in can read it and find it by a skill and a place.
--
--   skills          the trades the business offers, 1 to 12 of them, each 1 to 60 characters.
--   area_served     the town or postcode as the manager typed it; latitude and longitude are where it was found.
--   travels_miles   how far from there the business will travel for work, 1 to 200 miles.
--   is_published    whether people outside the organisation can find and read it.
--
-- Additive and safe to re-run: a new table only, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.business_profiles (
	organisation_id uuid primary key references public.organisations (id) on delete cascade,
	trading_name text not null check (char_length(trading_name) between 1 and 120),
	description text not null default '' check (char_length(description) <= 2000),
	skills text[] not null check (cardinality(skills) between 1 and 12),
	area_served text not null check (char_length(area_served) between 1 and 80),
	latitude double precision not null check (latitude between -90 and 90),
	longitude double precision not null check (longitude between -180 and 180),
	travels_miles smallint not null check (travels_miles between 1 and 200),
	contact_email text not null default '' check (char_length(contact_email) <= 254),
	contact_phone text not null default '' check (char_length(contact_phone) <= 30),
	website text not null default '' check (char_length(website) <= 200),
	is_published boolean not null default false,
	updated_by uuid references auth.users (id) on delete set null,
	updated_at timestamptz not null default now()
);

create index if not exists business_profiles_published on public.business_profiles (is_published) where is_published;

alter table public.business_profiles enable row level security;

drop policy if exists "people read published profiles and their own" on public.business_profiles;
create policy "people read published profiles and their own" on public.business_profiles
	for select using (is_published or public.can_reach_organisation(organisation_id));

drop policy if exists "organisation managers keep their profile" on public.business_profiles;
create policy "organisation managers keep their profile" on public.business_profiles
	for all using (public.can_manage_organisation(organisation_id)) with check (public.can_manage_organisation(organisation_id));

commit;

notify pgrst, 'reload schema';
