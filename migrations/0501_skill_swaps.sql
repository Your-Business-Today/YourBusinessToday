-- 0501: the skill swap board. A business posts an ad offering a skill, other businesses offer a skill back, and the
-- poster accepts one offer, which closes the ad.
--
-- Task "The skill swap board" (458fd4ca, step 3 of the skill swap story, 17 Dec 2026). James: "skill swap is a
-- simple UI, you put up an ad, I will paint your roof and people make offers, like i will clean your gutters".
--
--   skill_swap_ads.offering      what the poster will do, in their words ("I will paint your roof"), 1 to 200 characters.
--   skill_swap_ads.area          where the work is, 1 to 80 characters.
--   skill_swap_ads.closed_at     set when the poster accepts an offer; the ad takes no more offers after it.
--   skill_swap_offers.offering   what the other business will do in return ("I will clean your gutters").
--
-- Both sides are organisations with a business profile. Anyone signed in reads the open board; an ad's offers are read
-- only by the poster's organisation and the organisation that made each offer.
--
-- Additive and safe to re-run: new tables only, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.skill_swap_ads (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.business_profiles (organisation_id) on delete cascade,
	offering text not null check (char_length(offering) between 1 and 200),
	area text not null check (char_length(area) between 1 and 80),
	posted_by uuid not null references auth.users (id) on delete cascade,
	posted_at timestamptz not null default now(),
	closed_at timestamptz
);

create table if not exists public.skill_swap_offers (
	id uuid primary key default gen_random_uuid(),
	ad_id uuid not null references public.skill_swap_ads (id) on delete cascade,
	organisation_id uuid not null references public.business_profiles (organisation_id) on delete cascade,
	offering text not null check (char_length(offering) between 1 and 200),
	offered_by uuid not null references auth.users (id) on delete cascade,
	offered_at timestamptz not null default now(),
	constraint skill_swap_offers_one_per_business unique (ad_id, organisation_id)
);

alter table public.skill_swap_ads add column if not exists accepted_offer_id uuid references public.skill_swap_offers (id) on delete set null;

create index if not exists skill_swap_ads_open on public.skill_swap_ads (posted_at desc) where closed_at is null;

alter table public.skill_swap_ads enable row level security;
alter table public.skill_swap_offers enable row level security;

drop policy if exists "anyone signed in reads the skill swap board" on public.skill_swap_ads;
create policy "anyone signed in reads the skill swap board" on public.skill_swap_ads
	for select using (auth.uid() is not null);

drop policy if exists "an organisation's managers post and close its ads" on public.skill_swap_ads;
create policy "an organisation's managers post and close its ads" on public.skill_swap_ads
	for all using (public.can_manage_organisation(organisation_id)) with check (public.can_manage_organisation(organisation_id));

drop policy if exists "the two sides read an offer" on public.skill_swap_offers;
create policy "the two sides read an offer" on public.skill_swap_offers
	for select using (
		public.can_reach_organisation(organisation_id)
		or exists (select 1 from public.skill_swap_ads ad where ad.id = skill_swap_offers.ad_id and public.can_reach_organisation(ad.organisation_id))
	);

drop policy if exists "another business's managers offer on an open ad" on public.skill_swap_offers;
create policy "another business's managers offer on an open ad" on public.skill_swap_offers
	for insert with check (
		public.can_manage_organisation(organisation_id)
		and exists (
			select 1 from public.skill_swap_ads ad
			where ad.id = skill_swap_offers.ad_id and ad.closed_at is null and ad.organisation_id <> skill_swap_offers.organisation_id
		)
	);

commit;

notify pgrst, 'reload schema';
