-- 0297: held uploads — the files a person drops into the upload box for the whole
-- chat, held for them until their Claude files each one on the task it belongs to.
--
-- Asked for by James, 1 Dec 2026 (task cca7044c): eleven screenshots across five
-- tasks meant five boxes, one per task. Now one box takes them all, and Claude looks
-- at each and files it. A held upload is one file: who it is held for, the name and
-- type it is shown under, and where in the private task-attachments bucket it lies.
-- Like a task upload grant, a row is written when the box asks for a link and the
-- file is recorded once, by one conditional update, while the link is live
-- (recorded_at, with the size that arrived). Filing it on a task is one more
-- conditional update (filed_at): the attachment takes the held upload's id and
-- storage path, so the file is never copied or moved.
--
-- Only the connector writes here, through the service role, so row level security
-- is on with no policies. One new table; no existing row is changed. Additive and
-- safe to re-run; nothing reads it until the box is drawn for the whole chat.

begin;

set local lock_timeout = '10s';

create table if not exists public.held_uploads (
	id uuid primary key default gen_random_uuid(),
	held_for uuid not null references public.profiles (id) on delete cascade,
	filename text not null,
	mime_type text not null,
	byte_count bigint,
	storage_path text not null unique,
	expires_at timestamptz not null,
	recorded_at timestamptz,
	filed_at timestamptz,
	created_at timestamptz not null default now()
);

alter table public.held_uploads drop constraint if exists held_uploads_filename_length;
alter table public.held_uploads add constraint held_uploads_filename_length
	check (char_length(filename) between 1 and 255);

alter table public.held_uploads drop constraint if exists held_uploads_mime_type_shape;
alter table public.held_uploads add constraint held_uploads_mime_type_shape
	check (mime_type ~ '^[^/[:space:]]{1,127}/[^/[:space:]]{1,127}$');

alter table public.held_uploads drop constraint if exists held_uploads_byte_count_range;
alter table public.held_uploads add constraint held_uploads_byte_count_range
	check (byte_count is null or byte_count between 1 and 26214400);

create index if not exists held_uploads_held_for_created
	on public.held_uploads (held_for, created_at);

alter table public.held_uploads enable row level security;

commit;

notify pgrst, 'reload schema';
