import type { SupabaseClient } from '@supabase/supabase-js';
import { LegacyArchiveRowLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { archiveRowColumns, archiveTableColumns, parseArchiveRow, parseArchiveTable, type ArchiveRow, type ArchiveTable } from './archiveTableRecord';
import { legacyArchiveColumns, parseLegacyArchive, type LegacyArchive } from './legacyArchiveRecord';
import type { ArchiveRowsQuery } from '$lib/legacyArchives/archiveRowsQuery';

/** One page of a table's rows, and how many rows match the query in the whole table. */
export type ArchiveRowsPage = { rows: ArchiveRow[]; matchingRowCount: number };

const tables = { archives: 'legacy_archives', archivedTables: 'legacy_archive_tables', archivedRows: 'legacy_archive_rows' } as const;
const likeWildcards = /[\\%_]/g;

/** The archives kept on a project, newest export first, as the person asking may see them. */
export async function readArchivesOnProject(supabase: SupabaseClient, projectId: string): Promise<LegacyArchive[]> {
	const { data, error } = await supabase
		.from(tables.archives)
		.select(legacyArchiveColumns)
		.eq('project_id', projectId)
		.order('export_built_at', { ascending: false });
	if (error !== null) throw error;
	return (data ?? []).map(parseLegacyArchive);
}

/** The tables of the archives given, by name. */
export async function readTablesOfArchives(supabase: SupabaseClient, archiveIds: string[]): Promise<ArchiveTable[]> {
	if (archiveIds.length === 0) return [];
	const { data, error } = await supabase.from(tables.archivedTables).select(archiveTableColumns).in('archive_id', archiveIds).order('table_name');
	if (error !== null) throw error;
	return (data ?? []).map(parseArchiveTable);
}

/** The archived table with that id, when the person asking can reach its project. */
export async function readArchivedTable(supabase: SupabaseClient, tableId: string): Promise<ArchiveTable | null> {
	const { data, error } = await supabase.from(tables.archivedTables).select(archiveTableColumns).eq('id', tableId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return parseArchiveTable(data);
}

/** One page of the table's rows, sorted and searched as asked across the whole table. */
export async function readArchivedRowsPage(supabase: SupabaseClient, table: ArchiveTable, query: ArchiveRowsQuery): Promise<ArchiveRowsPage> {
	const { rowsPerPage } = LegacyArchiveRowLimits;
	const firstPlace = (query.pageNumber - 1) * rowsPerPage;
	const searchPattern = `%${likePatternOf(query.search)}%`;
	let request = supabase.from(tables.archivedRows).select(archiveRowColumns, { count: 'exact' }).eq('archive_table_id', table.id);
	if (query.search !== '') request = request.ilike('row_words', searchPattern);
	if (query.sortColumn !== null) request = request.order(`fields->>"${query.sortColumn}"`, { ascending: !query.isDescending });
	const { data, error, count } = await request.order('row_number', { ascending: true }).range(firstPlace, firstPlace + rowsPerPage - 1);
	if (error !== null) throw error;
	return { rows: (data ?? []).map(parseArchiveRow), matchingRowCount: count ?? 0 };
}

/** The row at that place in the table's CSV. */
export async function readArchivedRow(supabase: SupabaseClient, table: ArchiveTable, rowNumber: number): Promise<ArchiveRow | null> {
	const { data, error } = await supabase
		.from(tables.archivedRows)
		.select(archiveRowColumns)
		.eq('archive_table_id', table.id)
		.eq('row_number', rowNumber)
		.maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return parseArchiveRow(data);
}

/** Whether the project keeps a legacy archive, which is when its Legacy data tab is shown. */
export async function holdsLegacyArchive(supabase: SupabaseClient, projectId: string): Promise<boolean> {
	const { count, error } = await supabase.from(tables.archives).select('id', { count: 'exact', head: true }).eq('project_id', projectId);
	if (error !== null) throw error;
	return (count ?? 0) > 0;
}

function likePatternOf(search: string): string {
	return search.toLowerCase().replace(likeWildcards, (wildcard) => `\\${wildcard}`);
}
