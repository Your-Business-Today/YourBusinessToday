-- 0508: a filed email is tagged to every document, record and Business Brain page it bears on.
--
-- Task "Tags to documents and records" (45de1f13, 19 Dec 2026). A filed email has one home, the record it
-- concerns. A tag is a further thing in the same organisation the email bears on: one of its documents, a
-- Business Brain page, or another customer, supplier or lead. An attachment kept as a document is that
-- document tagged to its email, marked as its attachment. The email's body is still never kept.
--
--   filed_email_tags   one row for each thing an organisation's filed email is tagged to.
--
-- Only the organisation's own people read or keep tags, and only on an email filed for that organisation.
--
-- Additive and safe to run twice: one new table, nothing existing is changed.

begin;

set local lock_timeout = '10s';

create table if not exists public.filed_email_tags (
	id uuid primary key default gen_random_uuid(),
	organisation_id uuid not null references public.organisations (id) on delete cascade,
	filed_email_id uuid not null references public.filed_emails (id) on delete cascade,
	document_id uuid references public.project_documents (id) on delete cascade,
	brain_page_id uuid references public.business_brain_pages (id) on delete cascade,
	books_customer_id uuid references public.books_customers (id) on delete cascade,
	books_supplier_id uuid references public.books_suppliers (id) on delete cascade,
	client_id uuid references public.clients (id) on delete cascade,
	is_attachment boolean not null default false,
	tagged_by_account_id uuid references auth.users (id) on delete set null,
	tagged_at timestamptz not null default now(),
	constraint filed_email_tags_tagged_to_one_thing
		check (num_nonnulls(document_id, brain_page_id, books_customer_id, books_supplier_id, client_id) = 1),
	constraint filed_email_tags_attachment_is_a_document check (not is_attachment or document_id is not null)
);

create unique index if not exists filed_email_tags_once_per_document
	on public.filed_email_tags (document_id, filed_email_id) where document_id is not null;

create unique index if not exists filed_email_tags_once_per_brain_page
	on public.filed_email_tags (brain_page_id, filed_email_id) where brain_page_id is not null;

create unique index if not exists filed_email_tags_once_per_customer
	on public.filed_email_tags (books_customer_id, filed_email_id) where books_customer_id is not null;

create unique index if not exists filed_email_tags_once_per_supplier
	on public.filed_email_tags (books_supplier_id, filed_email_id) where books_supplier_id is not null;

create unique index if not exists filed_email_tags_once_per_lead
	on public.filed_email_tags (client_id, filed_email_id) where client_id is not null;

create index if not exists filed_email_tags_by_email on public.filed_email_tags (filed_email_id);

create index if not exists filed_email_tags_by_organisation on public.filed_email_tags (organisation_id, tagged_at desc);

alter table public.filed_email_tags enable row level security;

drop policy if exists "people keep their organisations' email tags" on public.filed_email_tags;
create policy "people keep their organisations' email tags" on public.filed_email_tags
	for all
	using (public.can_reach_organisation(organisation_id))
	with check (
		public.can_reach_organisation(organisation_id)
		and exists (
			select 1 from public.filed_emails email
			where email.id = filed_email_tags.filed_email_id
				and email.organisation_id = filed_email_tags.organisation_id
		)
	);

commit;

notify pgrst, 'reload schema';
