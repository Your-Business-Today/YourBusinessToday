-- 0309: a project keeps a shut-down client system's whole export, read and never changed.
--
-- When a client system is shut down (Jewel Bespoke Build first, James, 3 Dec
-- 2026), the export every portal built on the template makes is kept in YBT:
-- one CSV per table, schema.md, every stored file in its original format,
-- database.bacpac and README.md. The person's own Claude unpacks it on their
-- machine and sends each piece to a signed upload link; the site never
-- receives the zip whole.
--
--   legacy_archives            one export kept on a project: the system it came
--                              from, the export's own reference and when it was
--                              built, who loaded it, when its pieces were laid
--                              out from its manifest and when it was finished.
--   legacy_archive_tables      each exported table: its name, its columns with
--                              the types schema.md gives, the rows the export
--                              declares, and its CSV's size and SHA-256.
--   legacy_archive_files       each stored file: its container and path, size
--                              and SHA-256.
--   legacy_archive_sql_files   the files that keep the SQL: database.bacpac,
--                              schema.md and README.md, size and SHA-256.
--   legacy_archive_pieces      a view of the three as the pieces that are sent,
--                              each with its place in the export and in storage.
--
-- A piece's arrived_at and arrived_byte_count are set once the file in storage
-- is the size the export declared. An archive is finished only when every piece
-- has arrived; from then nothing adds to it, changes it or deletes from it.
--
-- The files are kept in the private legacy-archives bucket, under
-- <project>/<archive>/: manifests/ (what the export declares, sent first),
-- sending/ (the lists of upload links the person's script fetches) and
-- pieces/<piece id>, each sent to a signed upload link the server grants. src/lib/legacyArchives/legacyArchiveLimits.ts reads the
-- same limits as the columns and the bucket.
--
-- Who sees it: the people on the project, through can_reach_project from 0052.
-- database.bacpac holds the values the CSVs leave empty, so only an
-- administrator (is_administrator, 0051) may fetch it. Everything is written by
-- the connector, on the server, once it has checked the person asking is on the
-- project: no policy lets a person's own session add, change or delete a row or
-- a file, and the functions that lay out, record and finish an archive run for
-- the server alone and refuse an archive that is finished.
--
-- An archive holds records the business must keep, so it never goes with its
-- project: a project holding one cannot be deleted.
--
-- Additive and safe to re-run. The names were never used in this database, and
-- the guard below stops the migration if a table of one of them is already
-- there in another shape.

begin;

do $$
begin
	if to_regclass('public.legacy_archives') is not null and not exists (
		select 1 from information_schema.columns
		where table_schema = 'public' and table_name = 'legacy_archives' and column_name = 'laid_out_at'
	) then
		raise exception 'public.legacy_archives already exists in another shape; nothing was created';
	end if;
end;
$$;

create table if not exists public.legacy_archives (
	id uuid primary key default gen_random_uuid(),
	project_id uuid not null references public.projects (id) on delete restrict,
	source_system text not null check (char_length(source_system) between 1 and 120),
	export_reference text not null check (char_length(export_reference) between 1 and 200),
	export_built_at timestamptz not null,
	loaded_by uuid references auth.users (id) on delete set null,
	started_at timestamptz not null default now(),
	laid_out_at timestamptz,
	completed_at timestamptz,
	unique (project_id, source_system, export_reference),
	check (completed_at is null or laid_out_at is not null)
);

create table if not exists public.legacy_archive_tables (
	id uuid primary key default gen_random_uuid(),
	archive_id uuid not null references public.legacy_archives (id) on delete restrict,
	table_name text not null check (char_length(table_name) between 1 and 128 and position('/' in table_name) = 0),
	columns jsonb not null check (jsonb_typeof(columns) = 'array' and jsonb_array_length(columns) <= 1024),
	declared_row_count bigint not null check (declared_row_count between 0 and 9007199254740991),
	byte_count bigint not null check (byte_count between 0 and 5368709120),
	sha256 text not null check (sha256 ~ '^[0-9a-f]{64}$'),
	arrived_at timestamptz,
	arrived_byte_count bigint,
	unique (archive_id, table_name),
	check ((arrived_at is null) = (arrived_byte_count is null))
);

create table if not exists public.legacy_archive_files (
	id uuid primary key default gen_random_uuid(),
	archive_id uuid not null references public.legacy_archives (id) on delete restrict,
	container text not null check (char_length(container) between 1 and 128 and position('/' in container) = 0),
	file_path text not null check (char_length(file_path) between 1 and 1024),
	byte_count bigint not null check (byte_count between 0 and 5368709120),
	sha256 text not null check (sha256 ~ '^[0-9a-f]{64}$'),
	arrived_at timestamptz,
	arrived_byte_count bigint,
	unique (archive_id, container, file_path),
	check ((arrived_at is null) = (arrived_byte_count is null))
);

create table if not exists public.legacy_archive_sql_files (
	id uuid primary key default gen_random_uuid(),
	archive_id uuid not null references public.legacy_archives (id) on delete restrict,
	file_name text not null check (file_name in ('database.bacpac', 'schema.md', 'README.md')),
	byte_count bigint not null check (byte_count between 0 and 5368709120),
	sha256 text not null check (sha256 ~ '^[0-9a-f]{64}$'),
	arrived_at timestamptz,
	arrived_byte_count bigint,
	unique (archive_id, file_name),
	check ((arrived_at is null) = (arrived_byte_count is null))
);

create or replace view public.legacy_archive_pieces with (security_invoker = true) as
	select piece.id, piece.archive_id, 'table'::text as kind, 'tables/' || piece.table_name || '.csv' as export_path,
		archive.project_id::text || '/' || archive.id::text || '/pieces/' || piece.id::text as storage_path,
		piece.byte_count, piece.sha256, piece.arrived_at, piece.arrived_byte_count
	from public.legacy_archive_tables piece join public.legacy_archives archive on archive.id = piece.archive_id
	union all
	select piece.id, piece.archive_id, 'file'::text, 'files/' || piece.container || '/' || piece.file_path,
		archive.project_id::text || '/' || archive.id::text || '/pieces/' || piece.id::text,
		piece.byte_count, piece.sha256, piece.arrived_at, piece.arrived_byte_count
	from public.legacy_archive_files piece join public.legacy_archives archive on archive.id = piece.archive_id
	union all
	select piece.id, piece.archive_id, 'sql_file'::text, piece.file_name,
		archive.project_id::text || '/' || archive.id::text || '/pieces/' || piece.id::text,
		piece.byte_count, piece.sha256, piece.arrived_at, piece.arrived_byte_count
	from public.legacy_archive_sql_files piece join public.legacy_archives archive on archive.id = piece.archive_id;

create or replace function public.can_reach_legacy_archive(archive uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
	select exists (select 1 from legacy_archives where id = archive and public.can_reach_project(project_id));
$$;

alter table public.legacy_archives enable row level security;
alter table public.legacy_archive_tables enable row level security;
alter table public.legacy_archive_files enable row level security;
alter table public.legacy_archive_sql_files enable row level security;

drop policy if exists "people on a project see its legacy archives" on public.legacy_archives;
create policy "people on a project see its legacy archives" on public.legacy_archives
	for select using (public.can_reach_project(project_id));

drop policy if exists "people on a project see its archived tables" on public.legacy_archive_tables;
create policy "people on a project see its archived tables" on public.legacy_archive_tables
	for select using (public.can_reach_legacy_archive(archive_id));

drop policy if exists "people on a project see its archived files" on public.legacy_archive_files;
create policy "people on a project see its archived files" on public.legacy_archive_files
	for select using (public.can_reach_legacy_archive(archive_id));

drop policy if exists "people on a project see its archived sql files" on public.legacy_archive_sql_files;
create policy "people on a project see its archived sql files" on public.legacy_archive_sql_files
	for select using (public.can_reach_legacy_archive(archive_id));

-- The archive the server may write to: one that exists and is not finished. Refuses otherwise.
create or replace function public.writable_legacy_archive(archive uuid)
returns public.legacy_archives
language plpgsql
security definer
set search_path to 'public'
as $$
declare
	target public.legacy_archives;
begin
	select * into target from legacy_archives where id = archive for update;
	if not found then
		raise exception 'No legacy archive has that id' using errcode = 'P0002';
	end if;
	if target.completed_at is not null then
		raise exception 'That legacy archive is finished, and nothing adds to it' using errcode = '42501';
	end if;
	return target;
end;
$$;

-- Lays out every piece the manifest declares, all or none, once.
create or replace function public.lay_out_legacy_archive(archive uuid, manifest jsonb)
returns void
language plpgsql
security definer
set search_path to 'public'
as $$
declare
	target public.legacy_archives := public.writable_legacy_archive(archive);
begin
	if target.laid_out_at is not null then
		return;
	end if;
	insert into legacy_archive_tables (archive_id, table_name, columns, declared_row_count, byte_count, sha256)
		select archive, given.name, given.columns, given."rowCount", given."byteCount", given.sha256
		from jsonb_to_recordset(manifest -> 'tables') as given (name text, columns jsonb, "rowCount" bigint, "byteCount" bigint, sha256 text);
	insert into legacy_archive_files (archive_id, container, file_path, byte_count, sha256)
		select archive, given.container, given.path, given."byteCount", given.sha256
		from jsonb_to_recordset(manifest -> 'files') as given (container text, path text, "byteCount" bigint, sha256 text);
	insert into legacy_archive_sql_files (archive_id, file_name, byte_count, sha256)
		select archive, given.name, given."byteCount", given.sha256
		from jsonb_to_recordset(manifest -> 'sqlFiles') as given (name text, "byteCount" bigint, sha256 text);
	update legacy_archives set laid_out_at = now() where id = archive;
end;
$$;

-- Records every waiting piece whose file is in storage at the size declared; names the ones that are not.
create or replace function public.record_legacy_archive_arrivals(archive uuid)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $$
declare
	target public.legacy_archives := public.writable_legacy_archive(archive);
	piece_table text;
	recorded_now integer;
	recorded integer := 0;
	mismatched jsonb;
begin
	foreach piece_table in array array['legacy_archive_tables', 'legacy_archive_files', 'legacy_archive_sql_files'] loop
		execute format(
			'update public.%I piece set arrived_at = now(), arrived_byte_count = (stored.metadata ->> %L)::bigint
			from storage.objects stored
			where piece.archive_id = $1 and piece.arrived_at is null
				and stored.bucket_id = %L
				and stored.name = $2 || %L || piece.id::text
				and (stored.metadata ->> %L)::bigint = piece.byte_count',
			piece_table, 'size', 'legacy-archives', '/pieces/', 'size'
		) using archive, target.project_id::text || '/' || target.id::text;
		get diagnostics recorded_now = row_count;
		recorded := recorded + recorded_now;
	end loop;
	select coalesce(jsonb_agg(wrong.export_path order by wrong.export_path), '[]'::jsonb) into mismatched
	from (
		select piece.export_path from legacy_archive_pieces piece
		join storage.objects stored on stored.bucket_id = 'legacy-archives' and stored.name = piece.storage_path
		where piece.archive_id = archive and piece.arrived_at is null
			and (stored.metadata ->> 'size')::bigint is distinct from piece.byte_count
		order by piece.export_path
		limit 20
	) wrong;
	return jsonb_build_object('recorded', recorded, 'mismatched', mismatched);
end;
$$;

-- Finishes the archive once every piece it declares has arrived; false when one has not.
create or replace function public.complete_legacy_archive(archive uuid)
returns boolean
language plpgsql
security definer
set search_path to 'public'
as $$
declare
	target public.legacy_archives := public.writable_legacy_archive(archive);
begin
	if target.laid_out_at is null then
		return false;
	end if;
	if exists (select 1 from legacy_archive_pieces where archive_id = archive and arrived_at is null) then
		return false;
	end if;
	update legacy_archives set completed_at = now() where id = archive;
	return true;
end;
$$;

-- What the archive declares and how much of it has arrived, as the caller may see it.
create or replace function public.legacy_archive_counts(archive uuid)
returns jsonb
language sql
stable
security invoker
set search_path to 'public'
as $$
	select jsonb_build_object(
		'tables', count(*) filter (where kind = 'table'),
		'files', count(*) filter (where kind = 'file'),
		'sqlFiles', count(*) filter (where kind = 'sql_file'),
		'bytes', coalesce(sum(byte_count), 0),
		'arrived', count(*) filter (where arrived_at is not null),
		'waiting', count(*) filter (where arrived_at is null),
		'rows', (select coalesce(sum(declared_row_count), 0) from legacy_archive_tables where archive_id = archive)
	)
	from legacy_archive_pieces
	where archive_id = archive;
$$;

-- Whether the caller may fetch this object: anyone on the project, but database.bacpac only an administrator.
create or replace function public.may_read_legacy_archive_object(object_name text)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
	select exists (
		select 1 from legacy_archives archive
		where (storage.foldername(object_name))[1] = archive.project_id::text
			and (storage.foldername(object_name))[2] = archive.id::text
			and public.can_reach_project(archive.project_id)
	)
	and (
		public.is_administrator()
		or not exists (
			select 1 from legacy_archive_pieces piece
			join legacy_archive_sql_files sql_file on sql_file.id = piece.id
			where piece.storage_path = object_name and sql_file.file_name = 'database.bacpac'
		)
	);
$$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('legacy-archives', 'legacy-archives', false, 5368709120, null)
on conflict (id) do nothing;

drop policy if exists "people on a project read the pieces of its legacy archive" on storage.objects;
create policy "people on a project read the pieces of its legacy archive" on storage.objects
	for select using (bucket_id = 'legacy-archives' and public.may_read_legacy_archive_object(name));

revoke all on function public.writable_legacy_archive(uuid) from public, anon, authenticated;
revoke all on function public.lay_out_legacy_archive(uuid, jsonb) from public, anon, authenticated;
revoke all on function public.record_legacy_archive_arrivals(uuid) from public, anon, authenticated;
revoke all on function public.complete_legacy_archive(uuid) from public, anon, authenticated;
grant execute on function public.writable_legacy_archive(uuid) to service_role;
grant execute on function public.lay_out_legacy_archive(uuid, jsonb) to service_role;
grant execute on function public.record_legacy_archive_arrivals(uuid) to service_role;
grant execute on function public.complete_legacy_archive(uuid) to service_role;

commit;

notify pgrst, 'reload schema';
