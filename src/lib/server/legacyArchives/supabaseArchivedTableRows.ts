import type { SupabaseClient } from '@supabase/supabase-js';
import { archiveRowColumns, archiveTableColumns, parseArchiveRow, parseArchiveTable, type ArchiveRow } from './archiveTableRecord';

/** How a whole exported table is read: a page at a time, and no further than a bound no portal table reaches. */
export const ArchivedTableReading = { rowsPerRequest: 1000, mostRows: 50000 } as const;

const tables = { archivedTables: 'legacy_archive_tables', archivedRows: 'legacy_archive_rows' } as const;

/** Every row of the archive's table of that name, in the CSV's order; none when the export carried no such table. */
export async function readArchivedTableRows(supabase: SupabaseClient, archiveId: string, tableName: string): Promise<ArchiveRow[]> {
	const tableId = await idOfTableNamed(supabase, archiveId, tableName);
	if (tableId === null) return [];
	return readEveryRow(supabase, tableId);
}

async function idOfTableNamed(supabase: SupabaseClient, archiveId: string, tableName: string): Promise<string | null> {
	const { data, error } = await supabase
		.from(tables.archivedTables)
		.select(archiveTableColumns)
		.eq('archive_id', archiveId)
		.eq('table_name', tableName)
		.maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return parseArchiveTable(data).id;
}

async function readEveryRow(supabase: SupabaseClient, tableId: string): Promise<ArchiveRow[]> {
	const { rowsPerRequest, mostRows } = ArchivedTableReading;
	const rows: ArchiveRow[] = [];
	for (let firstPlace = 0; firstPlace < mostRows; firstPlace += rowsPerRequest) {
		const page = await readRowsFrom(supabase, tableId, firstPlace);
		rows.push(...page);
		if (page.length < rowsPerRequest) break;
	}
	return rows;
}

async function readRowsFrom(supabase: SupabaseClient, tableId: string, firstPlace: number): Promise<ArchiveRow[]> {
	const { rowsPerRequest } = ArchivedTableReading;
	const { data, error } = await supabase
		.from(tables.archivedRows)
		.select(archiveRowColumns)
		.eq('archive_table_id', tableId)
		.order('row_number', { ascending: true })
		.range(firstPlace, firstPlace + rowsPerRequest - 1);
	if (error !== null) throw error;
	return (data ?? []).map(parseArchiveRow);
}
