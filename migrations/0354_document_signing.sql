-- 0354: any document a product or an organisation keeps can be sent to named people
-- to sign, each by a one-time link that needs no login.
--
-- James, 8 Dec 2026: "secure document signing", so that a company needs no signing
-- service. The contract pack keeps its own signing (0285); this is for every other
-- document.
--
--   document_signing_requests   one sending of one version of a document: whether
--                               the signers sign in order or all at once, the note
--                               sent with it, the last day its links open, who sent
--                               it and, once withdrawn, who withdrew it and when.
--   document_signers            each person asked to sign, in their place in the
--                               order: their name and email, the hash of the link
--                               they were last sent (never the link itself), when
--                               it was first sent and last sent again, when they
--                               opened it, and when they signed or declined.
--
-- Who reaches a request or its signers is who reaches its document
-- (can_reach_document, 0281). A signer with no login reaches only their own row,
-- through the site's server by the hash of their link, never through these policies.
--
-- Additive and safe to re-run.

begin;

set local lock_timeout = '5s';

create table if not exists public.document_signing_requests (
	id uuid primary key default gen_random_uuid(),
	document_id uuid not null references public.project_documents (id) on delete cascade,
	version_number integer not null check (version_number between 1 and 9999),
	signing_order text not null check (signing_order in ('in_order', 'all_at_once')),
	message text check (char_length(message) between 1 and 2000),
	expires_on date not null,
	sent_by uuid references auth.users (id) on delete set null,
	sent_at timestamptz not null default now(),
	withdrawn_at timestamptz,
	withdrawn_by uuid references auth.users (id) on delete set null
);

create index if not exists document_signing_requests_by_document
	on public.document_signing_requests (document_id, sent_at desc);

create table if not exists public.document_signers (
	id uuid primary key default gen_random_uuid(),
	request_id uuid not null references public.document_signing_requests (id) on delete cascade,
	position integer not null check (position between 1 and 20),
	name text not null check (char_length(name) between 1 and 200),
	email text not null check (char_length(email) between 3 and 320),
	link_token_hash text unique check (char_length(link_token_hash) = 64),
	invited_at timestamptz,
	last_reminded_at timestamptz,
	reminder_count integer not null default 0 check (reminder_count between 0 and 50),
	opened_at timestamptz,
	signed_at timestamptz,
	declined_at timestamptz,
	decline_reason text check (char_length(decline_reason) between 1 and 2000),
	created_at timestamptz not null default now(),
	unique (request_id, position),
	check (signed_at is null or declined_at is null),
	check ((decline_reason is null) = (declined_at is null))
);

alter table public.document_signing_requests enable row level security;
alter table public.document_signers enable row level security;

drop policy if exists "people who reach a document see its signing" on public.document_signing_requests;
create policy "people who reach a document see its signing" on public.document_signing_requests
	for select using (
		exists (
			select 1 from public.project_documents document
			where document.id = document_signing_requests.document_id
				and public.can_reach_document(document.project_id, document.organisation_id)
		)
	);

drop policy if exists "people who reach a document send it to sign" on public.document_signing_requests;
create policy "people who reach a document send it to sign" on public.document_signing_requests
	for insert with check (
		sent_by = auth.uid()
		and withdrawn_at is null
		and exists (
			select 1 from public.project_documents document
			where document.id = document_signing_requests.document_id
				and public.can_reach_document(document.project_id, document.organisation_id)
		)
	);

drop policy if exists "people who reach a document withdraw its signing" on public.document_signing_requests;
create policy "people who reach a document withdraw its signing" on public.document_signing_requests
	for update using (
		exists (
			select 1 from public.project_documents document
			where document.id = document_signing_requests.document_id
				and public.can_reach_document(document.project_id, document.organisation_id)
		)
	);

drop policy if exists "people who reach a document see its signers" on public.document_signers;
create policy "people who reach a document see its signers" on public.document_signers
	for select using (
		exists (
			select 1 from public.document_signing_requests request
			join public.project_documents document on document.id = request.document_id
			where request.id = document_signers.request_id
				and public.can_reach_document(document.project_id, document.organisation_id)
		)
	);

drop policy if exists "people who reach a document name its signers" on public.document_signers;
create policy "people who reach a document name its signers" on public.document_signers
	for insert with check (
		opened_at is null and signed_at is null and declined_at is null
		and exists (
			select 1 from public.document_signing_requests request
			join public.project_documents document on document.id = request.document_id
			where request.id = document_signers.request_id
				and public.can_reach_document(document.project_id, document.organisation_id)
		)
	);

drop policy if exists "people who reach a document send its signers their links" on public.document_signers;
create policy "people who reach a document send its signers their links" on public.document_signers
	for update using (
		exists (
			select 1 from public.document_signing_requests request
			join public.project_documents document on document.id = request.document_id
			where request.id = document_signers.request_id
				and public.can_reach_document(document.project_id, document.organisation_id)
		)
	);

commit;

notify pgrst, 'reload schema';
