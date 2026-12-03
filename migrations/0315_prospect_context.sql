-- 0315: whatever a person or a Claude adds to a picked firm on the Pipeline — a link, a note or
-- a file — kept at once on the firm, and connections a person adds by hand.
--
-- James, 3 Dec 2026 (story 470c97f9, piece 0f3290be): "how do i add context of all kinds links
-- images whatever to biuld out firms, people, relationships". The Add anything box keeps each
-- item on the firm; read_at stays null until a Claude has read it and filed what it says on the
-- right person, so the next research run or copied prompt knows what is new. A link is kept as
-- a link and never fetched.
--
-- A connection a person types in on the site has no screenshot behind it, so capture_id on
-- network_connections may now be empty, and added_by says who added it.
--
-- The limits mirror src/lib/data/prospectContext/contextRules.ts, which the door checks first.
-- Adds a table, a column and a storage policy, and lets one column be empty. No row is changed. Safe to re-run.

begin;

set local lock_timeout = '10s';

create table if not exists public.prospect_context (
	id uuid primary key default gen_random_uuid(),
	company_number text not null references public.picked_prospects (company_number) on delete cascade,
	kind text not null,
	body text not null,
	filename text,
	mime_type text,
	byte_count bigint,
	storage_path text,
	added_by uuid references auth.users (id) on delete set null,
	added_at timestamptz not null default now(),
	read_at timestamptz
);

alter table public.prospect_context drop constraint if exists prospect_context_kind;
alter table public.prospect_context add constraint prospect_context_kind
	check (kind in ('link', 'note', 'file'));
alter table public.prospect_context drop constraint if exists prospect_context_body_length;
alter table public.prospect_context add constraint prospect_context_body_length
	check (char_length(body) between 1 and 5000);
alter table public.prospect_context drop constraint if exists prospect_context_file_held;
alter table public.prospect_context add constraint prospect_context_file_held
	check ((kind = 'file') = (storage_path is not null));
alter table public.prospect_context drop constraint if exists prospect_context_filename_length;
alter table public.prospect_context add constraint prospect_context_filename_length
	check (filename is null or char_length(filename) between 1 and 255);
alter table public.prospect_context drop constraint if exists prospect_context_byte_count;
alter table public.prospect_context add constraint prospect_context_byte_count
	check (byte_count is null or byte_count between 1 and 26214400);

create index if not exists prospect_context_firm on public.prospect_context (company_number, added_at);

alter table public.prospect_context enable row level security;

drop policy if exists "project managers manage prospect context" on public.prospect_context;
create policy "project managers manage prospect context" on public.prospect_context
	for all using (public.is_project_manager()) with check (public.is_project_manager());

-- A kept file lies in the task-attachments bucket; the site signs its upload as the service,
-- and staff read it back only where a row names its path.
drop policy if exists "project managers read prospect context files" on storage.objects;
create policy "project managers read prospect context files" on storage.objects
	for select using (
		bucket_id = 'task-attachments'
		and public.is_project_manager()
		and exists (select 1 from public.prospect_context context where context.storage_path = name)
	);

alter table public.network_connections alter column capture_id drop not null;
alter table public.network_connections add column if not exists added_by uuid references auth.users (id) on delete set null;

commit;

notify pgrst, 'reload schema';
