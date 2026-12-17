-- 0499: reviews on a published business profile, left by people from other organisations.
--
-- Task "Reviews on a business profile" (0c43f1c1, step 2 of the skill swap story, 17 Dec 2026). James: "allow users
-- to do reviews etc and have it like a social network a bit like checkatrade". One row is one person's review of one
-- organisation's profile; writing again changes their review rather than adding another.
--
--   rating          1 to 5 stars.
--   words           what the reviewer says, 1 to 2000 characters.
--   reviewer_name   the name the review is signed with, as the reviewer's account gave it when they wrote it.
--
-- Additive and safe to re-run: a new table only, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.business_profile_reviews (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.business_profiles (organisation_id) on delete cascade,
	reviewer_account_id uuid not null references auth.users (id) on delete cascade,
	reviewer_name text not null check (char_length(reviewer_name) between 1 and 320),
	rating smallint not null check (rating between 1 and 5),
	words text not null check (char_length(words) between 1 and 2000),
	written_at timestamptz not null default now(),
	constraint business_profile_reviews_one_per_reviewer unique (organisation_id, reviewer_account_id)
);

alter table public.business_profile_reviews enable row level security;

drop policy if exists "people read the reviews of profiles they can read" on public.business_profile_reviews;
create policy "people read the reviews of profiles they can read" on public.business_profile_reviews
	for select using (
		public.can_reach_organisation(organisation_id)
		or exists (select 1 from public.business_profiles profile where profile.organisation_id = business_profile_reviews.organisation_id and profile.is_published)
	);

drop policy if exists "people outside an organisation review its published profile" on public.business_profile_reviews;
create policy "people outside an organisation review its published profile" on public.business_profile_reviews
	for all
	using (reviewer_account_id = auth.uid())
	with check (
		reviewer_account_id = auth.uid()
		and not exists (select 1 from public.organisation_members member where member.organisation_id = business_profile_reviews.organisation_id and member.account_id = auth.uid())
		and exists (select 1 from public.business_profiles profile where profile.organisation_id = business_profile_reviews.organisation_id and profile.is_published)
	);

commit;

notify pgrst, 'reload schema';
