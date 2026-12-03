-- 0307: prospect captures — the screenshots a staff member hands their Claude about a
-- person or a company (a LinkedIn profile, a company page, a web page), each kept on the
-- record it is about, so that every fact later read from it can say where it came from.
--
-- Asked for by James, 3 Dec 2026 (story 8c7294ae, piece 09446790). LinkedIn comes in only
-- as a screenshot a staff member supplies: nothing is fetched or scraped. A capture is one
-- file from the upload box for the whole chat (held_uploads, 0297), filed on a person or a
-- lead: it takes the held upload's id and storage path, so the file is never copied or
-- moved and is filed once. It says what kind of page it shows, the page's address where
-- known, one line on what it shows, who supplied it and when.
--
-- Staff read and write captures as they do people (is_project_manager); the connector
-- writes through the service role. Staff may open a capture's file in the private
-- task-attachments bucket, and only a file that is a capture. One new table and one new
-- storage policy; no existing row is changed. Additive and safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.prospect_captures (
	id uuid primary key,
	person_id uuid references public.people (id) on delete cascade,
	client_id uuid references public.clients (id) on delete cascade,
	page_kind text not null,
	page_address text,
	what_it_shows text not null,
	filename text not null,
	mime_type text not null,
	byte_count bigint not null,
	storage_path text not null unique,
	supplied_by uuid references public.profiles (id) on delete set null,
	supplied_at timestamptz not null default now()
);

alter table public.prospect_captures drop constraint if exists prospect_captures_about_someone;
alter table public.prospect_captures add constraint prospect_captures_about_someone
	check (person_id is not null or client_id is not null);

alter table public.prospect_captures drop constraint if exists prospect_captures_page_kind;
alter table public.prospect_captures add constraint prospect_captures_page_kind
	check (page_kind in ('linkedin_profile', 'linkedin_company', 'website', 'other'));

alter table public.prospect_captures drop constraint if exists prospect_captures_page_address_length;
alter table public.prospect_captures add constraint prospect_captures_page_address_length
	check (page_address is null or char_length(page_address) between 1 and 2000);

alter table public.prospect_captures drop constraint if exists prospect_captures_what_it_shows_length;
alter table public.prospect_captures add constraint prospect_captures_what_it_shows_length
	check (char_length(what_it_shows) between 1 and 500);

alter table public.prospect_captures drop constraint if exists prospect_captures_filename_length;
alter table public.prospect_captures add constraint prospect_captures_filename_length
	check (char_length(filename) between 1 and 255);

alter table public.prospect_captures drop constraint if exists prospect_captures_byte_count_range;
alter table public.prospect_captures add constraint prospect_captures_byte_count_range
	check (byte_count between 1 and 26214400);

create index if not exists prospect_captures_person on public.prospect_captures (person_id, supplied_at);
create index if not exists prospect_captures_client on public.prospect_captures (client_id, supplied_at);

alter table public.prospect_captures enable row level security;

drop policy if exists "project managers manage prospect captures" on public.prospect_captures;
create policy "project managers manage prospect captures" on public.prospect_captures
	for all using (public.is_project_manager()) with check (public.is_project_manager());

drop policy if exists "project managers read prospect capture files" on storage.objects;
create policy "project managers read prospect capture files" on storage.objects
	for select using (
		bucket_id = 'task-attachments'
		and public.is_project_manager()
		and exists (select 1 from public.prospect_captures capture where capture.storage_path = name)
	);

commit;

notify pgrst, 'reload schema';
