-- 0355: a review of a contract is kept on the document, against the one version it read.
--
-- James, 8 Dec 2026: "document review (contracts eg)", so that a director knows what
-- they are agreeing to before they sign. YBT calls no model: the person's own Claude
-- writes the review and files it here through the connector.
--
--   document_reviews          one review of one version of a document: its summary,
--                             who filed it and when.
--   document_review_clauses   the review clause by clause, in reading order: which
--                             clause, the words that matter, the rating against the
--                             company's positions, what was found and what to ask for.
--
-- A review is never changed once filed: a fresh reading is a new review. Who reaches a
-- review is who reaches its document (can_reach_document, 0281).
--
-- Additive and safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.document_reviews (
	id uuid primary key default gen_random_uuid(),
	document_id uuid not null references public.project_documents (id) on delete cascade,
	version_number integer not null check (version_number between 1 and 9999),
	summary text not null check (char_length(summary) between 1 and 4000),
	reviewed_by uuid references auth.users (id) on delete set null,
	reviewed_at timestamptz not null default now()
);

create index if not exists document_reviews_by_document
	on public.document_reviews (document_id, version_number desc, reviewed_at desc);

create table if not exists public.document_review_clauses (
	id uuid primary key default gen_random_uuid(),
	review_id uuid not null references public.document_reviews (id) on delete cascade,
	position integer not null check (position between 1 and 200),
	clause_reference text not null check (char_length(clause_reference) between 1 and 200),
	clause_text text check (char_length(clause_text) between 1 and 4000),
	rating text not null check (rating in ('acceptable', 'negotiate', 'unacceptable')),
	finding text not null check (char_length(finding) between 1 and 4000),
	ask_for text check (char_length(ask_for) between 1 and 2000),
	unique (review_id, position)
);

alter table public.document_reviews enable row level security;
alter table public.document_review_clauses enable row level security;

drop policy if exists "people who reach a document see its reviews" on public.document_reviews;
create policy "people who reach a document see its reviews" on public.document_reviews
	for select using (
		exists (
			select 1 from public.project_documents document
			where document.id = document_reviews.document_id
				and public.can_reach_document(document.project_id, document.organisation_id)
		)
	);

drop policy if exists "people who reach a document file its reviews" on public.document_reviews;
create policy "people who reach a document file its reviews" on public.document_reviews
	for insert with check (
		reviewed_by = auth.uid()
		and exists (
			select 1 from public.project_documents document
			where document.id = document_reviews.document_id
				and public.can_reach_document(document.project_id, document.organisation_id)
		)
	);

drop policy if exists "people who reach a document see its reviewed clauses" on public.document_review_clauses;
create policy "people who reach a document see its reviewed clauses" on public.document_review_clauses
	for select using (
		exists (
			select 1 from public.document_reviews review
			join public.project_documents document on document.id = review.document_id
			where review.id = document_review_clauses.review_id
				and public.can_reach_document(document.project_id, document.organisation_id)
		)
	);

drop policy if exists "people who file a review file its clauses" on public.document_review_clauses;
create policy "people who file a review file its clauses" on public.document_review_clauses
	for insert with check (
		exists (
			select 1 from public.document_reviews review
			where review.id = document_review_clauses.review_id
				and review.reviewed_by = auth.uid()
		)
	);

commit;

notify pgrst, 'reload schema';
