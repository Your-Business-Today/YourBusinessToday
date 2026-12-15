-- 0460: every page of Your Business Brain has an owner role, a day it was last
-- checked, and can be retired.
--
-- A brain grows without filling with stale or doubled pages only when someone
-- owns each page and anyone can retire one. Until now only a domain page could
-- leave, by taking the kind superseded (0203). Four columns on
-- business_brain_pages (0152):
--
--   owner_role          the role in the business that keeps the page right
--   last_checked_on     the day a person last said it still reads right
--   retired_at          when it was retired; null while it is in use
--   folded_into_page_id the page that took its knowledge in, when it was folded
--
-- Retiring dates a page and deletes nothing: the page, its revisions and its
-- links stay, and it still opens at its own address with its history. The
-- three search functions leave a retired page out, which is how it leaves
-- search and the chatbots, since a chatbot searches through them.
--
-- Additive and safe to re-run: four nullable columns, two constraints added
-- only when missing, and three functions replaced with the same signature.
-- No row is changed.

begin;

alter table public.business_brain_pages
	add column if not exists owner_role text check (owner_role is null or char_length(owner_role) between 1 and 120),
	add column if not exists last_checked_on date,
	add column if not exists retired_at timestamptz,
	add column if not exists folded_into_page_id uuid;

do $$
begin
	if not exists (select 1 from pg_constraint where conname = 'business_brain_pages_folded_into_own_organisation') then
		alter table public.business_brain_pages
			add constraint business_brain_pages_folded_into_own_organisation
			foreign key (folded_into_page_id, organisation_id)
			references public.business_brain_pages (id, organisation_id) on delete restrict;
	end if;
	if not exists (select 1 from pg_constraint where conname = 'business_brain_pages_folded_only_when_retired') then
		alter table public.business_brain_pages
			add constraint business_brain_pages_folded_only_when_retired
			check (folded_into_page_id is null or (retired_at is not null and folded_into_page_id <> id));
	end if;
end
$$;

create or replace function public.search_business_brain(
	target_organisation uuid,
	search_text text,
	most_pages integer default 20
)
returns table (
	page_id uuid,
	part_kind text,
	kind text,
	title text,
	summary text,
	excerpt text,
	updated_at timestamptz
)
language sql
stable
security invoker
set search_path = public
as $$
	with wanted as (
		select websearch_to_tsquery('english'::regconfig, search_text) as words
	)
	select
		page.id,
		part.kind,
		page.kind,
		page.title,
		page.summary,
		ts_headline('english'::regconfig, page.body, wanted.words, 'StartSel=**, StopSel=**, MaxWords=40, MinWords=15, MaxFragments=2, FragmentDelimiter=" … "'),
		page.updated_at
	from public.business_brain_pages page
	join public.business_brain_parts part on part.id = page.part_id
	cross join wanted
	where page.organisation_id = target_organisation
		and page.retired_at is null
		and page.search_words @@ wanted.words
	order by ts_rank(page.search_words, wanted.words) desc, page.updated_at desc
	limit least(greatest(most_pages, 1), 50);
$$;

create or replace function public.search_business_brain_parts(
	target_organisation uuid,
	search_text text,
	part_kinds text[],
	most_pages integer default 20
)
returns table (
	page_id uuid,
	part_kind text,
	kind text,
	title text,
	summary text,
	excerpt text,
	updated_at timestamptz
)
language sql
stable
security invoker
set search_path = public
as $$
	with wanted as (
		select websearch_to_tsquery('english'::regconfig, search_text) as words
	)
	select
		page.id,
		part.kind,
		page.kind,
		page.title,
		page.summary,
		ts_headline('english'::regconfig, page.body, wanted.words, 'StartSel=**, StopSel=**, MaxWords=40, MinWords=15, MaxFragments=2, FragmentDelimiter=" … "'),
		page.updated_at
	from public.business_brain_pages page
	join public.business_brain_parts part on part.id = page.part_id
	cross join wanted
	where page.organisation_id = target_organisation
		and page.project_id is null
		and page.retired_at is null
		and part.kind = any (part_kinds)
		and page.search_words @@ wanted.words
	order by ts_rank(page.search_words, wanted.words) desc, page.updated_at desc
	limit least(greatest(most_pages, 1), 50);
$$;

create or replace function public.search_product_brain(
	target_organisation uuid,
	target_project uuid,
	search_text text,
	part_kinds text[],
	most_pages integer default 20
)
returns table (
	page_id uuid,
	part_kind text,
	kind text,
	title text,
	summary text,
	excerpt text,
	updated_at timestamptz
)
language sql
stable
security invoker
set search_path = public
as $$
	with wanted as (
		select websearch_to_tsquery('english'::regconfig, search_text) as words
	)
	select
		page.id,
		part.kind,
		page.kind,
		page.title,
		page.summary,
		ts_headline('english'::regconfig, page.body, wanted.words, 'StartSel=**, StopSel=**, MaxWords=40, MinWords=15, MaxFragments=2, FragmentDelimiter=" … "'),
		page.updated_at
	from public.business_brain_pages page
	join public.business_brain_parts part on part.id = page.part_id
	cross join wanted
	where page.organisation_id = target_organisation
		and (page.project_id = target_project or (page.project_id is null and part.kind = any (part_kinds)))
		and page.retired_at is null
		and page.search_words @@ wanted.words
	order by page.project_id is null, ts_rank(page.search_words, wanted.words) desc, page.updated_at desc
	limit least(greatest(most_pages, 1), 50);
$$;

commit;
