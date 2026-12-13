import type { ManifestColumn } from '$lib/legacyArchives/legacyArchiveManifest';

/** One exported table of an archive: its columns, the rows the export declares, and how many of them are loaded. */
export type ArchiveTable = {
	id: string;
	archiveId: string;
	tableName: string;
	columns: ManifestColumn[];
	columnNames: string[];
	columnCount: number;
	declaredRowCount: number;
	loadedRowCount: number;
	hasArrived: boolean;
	isLoaded: boolean;
};

/** One row of an exported table: its place in the CSV and its fields by column name, as the export gave them. */
export type ArchiveRow = { rowNumber: number; fields: Record<string, string> };

/** The columns an archived table is read with. */
export const archiveTableColumns = 'id, archive_id, table_name, columns, declared_row_count, loaded_row_count, arrived_at, rows_loaded_at';

/** The columns an archived row is read with. */
export const archiveRowColumns = 'row_number, fields';

/** An archived table from its row. */
export function parseArchiveTable(row: Record<string, unknown>): ArchiveTable {
	const columns = (row.columns as ManifestColumn[]) ?? [];
	return {
		id: String(row.id),
		archiveId: String(row.archive_id),
		tableName: String(row.table_name),
		columns,
		columnNames: columns.map(({ name }) => name),
		columnCount: columns.length,
		declaredRowCount: Number(row.declared_row_count),
		loadedRowCount: Number(row.loaded_row_count ?? 0),
		hasArrived: row.arrived_at !== null,
		isLoaded: (row.rows_loaded_at ?? null) !== null
	};
}

/** An archived row from its row. */
export function parseArchiveRow(row: Record<string, unknown>): ArchiveRow {
	return { rowNumber: Number(row.row_number), fields: (row.fields as Record<string, string>) ?? {} };
}

/** Whether the rows loaded are the rows the export declared, once the CSV has been read to its end. */
export function holdsEveryDeclaredRow(table: ArchiveTable): boolean {
	return table.isLoaded && table.loadedRowCount === table.declaredRowCount;
}
