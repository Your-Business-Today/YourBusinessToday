-- 0372: a legacy archive's stored files read by container and folder.
--
-- 0309 keeps each stored file of a shut-down system with its container and its
-- path inside it. The project's Legacy data tab shows them as the system kept
-- them, a folder at a time, so:
--
--   legacy_archive_files.folder_path   the folder a file sits in: its path up to
--                                      the last slash, or '' at the top of its
--                                      container. Worked out from file_path, so it
--                                      never disagrees with it.
--   legacy_archive_folders             a view of every folder of a container,
--                                      once each, with the folder it sits in
--                                      (parent_path, '' at the top) and its own
--                                      name, a folder that holds only folders
--                                      among them; read as the person asking may
--                                      read the files.
--   legacy_archive_containers          a view of each container with the number
--                                      of files it holds.
--
-- Nothing here adds to, changes or deletes what the export holds.
--
-- Additive and safe to re-run.

begin;

alter table public.legacy_archive_files add column if not exists folder_path text
	generated always as (case when position('/' in file_path) = 0 then '' else regexp_replace(file_path, '/[^/]*$', '') end) stored;

create index if not exists legacy_archive_files_by_folder on public.legacy_archive_files (archive_id, container, folder_path, file_path);

create or replace view public.legacy_archive_folders with (security_invoker = true) as
	select distinct held.archive_id, held.container,
		array_to_string(held.parts[1:depth.level], '/') as folder_path,
		array_to_string(held.parts[1:depth.level - 1], '/') as parent_path,
		held.parts[depth.level] as folder_name
	from (
		select distinct archive_id, container, string_to_array(folder_path, '/') as parts
		from public.legacy_archive_files
		where folder_path <> ''
	) held
	cross join lateral generate_series(1, cardinality(held.parts)) as depth (level);

create or replace view public.legacy_archive_containers with (security_invoker = true) as
	select archive_id, container, count(*) as file_count from public.legacy_archive_files group by archive_id, container;

commit;

notify pgrst, 'reload schema';
