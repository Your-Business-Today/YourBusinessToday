-- 0371: the rows of a legacy archive's tables, read on the project as the export gave them.
--
-- 0309 keeps each exported table's CSV whole in the private legacy-archives
-- bucket. This loads the CSV's rows into the database so the project's Legacy
-- data tab and the connector can page, sort and search them:
--
--   legacy_archive_rows    one row of an exported table: its place in the CSV
--                          (row_number, the first row after the header being 1)
--                          and its fields by column name, every value the text
--                          the CSV holds, never converted. row_words holds the
--                          values alone, lower-cased, for searching the whole
--                          table without matching a column's name.
--
-- legacy_archive_tables gains loaded_row_count, the rows loaded so far, and
-- rows_loaded_at, set once the CSV has been read to its end. A load runs a batch
-- at a time within a function's time limit and carries on from loaded_row_count;
-- a row already loaded is never loaded twice, because its table and place are its
-- key. The rows are read from a CSV that has already arrived, so loading them
-- adds nothing to what the export holds, and once a table's rows are loaded its
-- function refuses to add more.
--
-- Who sees them: the people on the project, as for the rest of the archive. No
-- policy lets anyone's own session add, change or delete a row; the server loads
-- them through load_legacy_archive_rows, granted to the server alone.
--
-- Additive and safe to re-run.

begin;

alter table public.legacy_archive_tables add column if not exists loaded_row_count bigint not null default 0;
alter table public.legacy_archive_tables add column if not exists rows_loaded_at timestamptz;

create or replace function public.legacy_archive_row_words(fields jsonb)
returns text
language sql
immutable
parallel safe
set search_path to 'public'
as $$
	select coalesce(lower(string_agg(field.value, chr(31) order by field.key)), '')
	from jsonb_each_text(fields) as field;
$$;

create table if not exists public.legacy_archive_rows (
	archive_table_id uuid not null references public.legacy_archive_tables (id) on delete restrict,
	row_number bigint not null check (row_number between 1 and 9007199254740991),
	fields jsonb not null check (jsonb_typeof(fields) = 'object'),
	row_words text generated always as (public.legacy_archive_row_words(fields)) stored,
	primary key (archive_table_id, row_number)
);

create or replace function public.can_reach_legacy_archive_table(archive_table uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
	select exists (select 1 from legacy_archive_tables where id = archive_table and public.can_reach_legacy_archive(archive_id));
$$;

alter table public.legacy_archive_rows enable row level security;

drop policy if exists "people on a project see the rows of its archived tables" on public.legacy_archive_rows;
create policy "people on a project see the rows of its archived tables" on public.legacy_archive_rows
	for select using (public.can_reach_legacy_archive_table(archive_table_id));

-- Loads one batch of a table's rows from its place in the CSV; is_last says the CSV ends with it. Answers the rows loaded so far.
create or replace function public.load_legacy_archive_rows(archive_table uuid, first_row_number bigint, batch jsonb, is_last boolean)
returns bigint
language plpgsql
security definer
set search_path to 'public'
as $$
declare
	target public.legacy_archive_tables;
	last_row_number bigint := first_row_number + jsonb_array_length(batch) - 1;
begin
	select * into target from legacy_archive_tables where id = archive_table for update;
	if not found then
		raise exception 'No archived table has that id' using errcode = 'P0002';
	end if;
	if target.arrived_at is null then
		raise exception 'That table''s CSV has not arrived, so it has no rows to load' using errcode = '42501';
	end if;
	if target.rows_loaded_at is not null then
		return target.loaded_row_count;
	end if;
	insert into legacy_archive_rows (archive_table_id, row_number, fields)
		select archive_table, first_row_number + given.place - 1, given.fields
		from jsonb_array_elements(batch) with ordinality as given (fields, place)
	on conflict (archive_table_id, row_number) do nothing;
	update legacy_archive_tables
	set loaded_row_count = greatest(loaded_row_count, last_row_number),
		rows_loaded_at = case when is_last then now() else null end
	where id = archive_table
	returning loaded_row_count into last_row_number;
	return last_row_number;
end;
$$;

revoke all on function public.load_legacy_archive_rows(uuid, bigint, jsonb, boolean) from public, anon, authenticated;
grant execute on function public.load_legacy_archive_rows(uuid, bigint, jsonb, boolean) to service_role;

commit;

notify pgrst, 'reload schema';
