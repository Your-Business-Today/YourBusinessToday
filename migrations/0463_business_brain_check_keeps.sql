-- 0463: a candidate of the brain check can be kept as it is.
--
-- The brain check works out what may be wrong across every page of Your
-- Business Brain: near-duplicates, pages with no source, pages told and never
-- verified, stale, thin and oversized pages. Revising, checking or retiring a
-- page settles its candidate by changing the page. Keeping a page as it is
-- changes nothing the check can see, so the person's word is kept here: one
-- row for a page and the kind of candidate it was kept against, with why and
-- who. The check leaves that page out of that kind from then on.
--
-- Additive and safe to re-run: one new table with its row level security.
-- No row of any other table is changed.

begin;

create table if not exists public.business_brain_check_keeps (
	organisation_id uuid not null,
	page_id uuid not null,
	kind text not null check (kind in ('near_duplicate', 'no_source', 'told_never_verified', 'stale', 'thin', 'oversized')),
	reason text not null check (char_length(reason) between 1 and 500),
	kept_by uuid references auth.users (id) on delete set null,
	kept_at timestamptz not null default now(),
	primary key (page_id, kind),
	foreign key (page_id, organisation_id)
		references public.business_brain_pages (id, organisation_id) on delete restrict
);

create index if not exists business_brain_check_keeps_by_organisation
	on public.business_brain_check_keeps (organisation_id);

alter table public.business_brain_check_keeps enable row level security;

drop policy if exists "people with the module keep its check candidates" on public.business_brain_check_keeps;
create policy "people with the module keep its check candidates" on public.business_brain_check_keeps
	for all using (public.can_use_organisation_module(organisation_id, 'business_brain'))
	with check (public.can_use_organisation_module(organisation_id, 'business_brain'));

commit;
