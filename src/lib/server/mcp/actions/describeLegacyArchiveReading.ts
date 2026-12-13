import { archiveRowsPageCount, type ArchiveRowsQuery } from '$lib/legacyArchives/archiveRowsQuery';
import { describeRowsLoaded } from '$lib/legacyArchives/archiveRowsLoaded';
import { describeArchive } from './describeLegacyArchive';
import type { ArchiveRow, ArchiveTable } from '$lib/server/legacyArchives/archiveTableRecord';
import type { ArchiveRowsPage } from '$lib/server/legacyArchives/supabaseArchiveReading';
import type { LegacyArchive } from '$lib/server/legacyArchives/legacyArchiveRecord';

export const legacyArchiveReadingActionNames = {
	tables: 'list_legacy_archive_tables',
	rows: 'read_legacy_archive_rows',
	row: 'read_legacy_archive_row'
} as const;

export const noReachableTable = `No archived table on a project you are on has that id. Call ${legacyArchiveReadingActionNames.tables} for the project's tables.`;

/** Every archive on the project with its tables, each with its row count and how far its rows are loaded. */
export function describeArchivedTables(archives: LegacyArchive[], tables: ArchiveTable[]): string {
	if (archives.length === 0) return 'The project keeps no legacy archive.';
	return archives.map((archive) => describeOneArchive(archive, tables.filter((table) => table.archiveId === archive.id))).join('\n\n');
}

function describeOneArchive(archive: LegacyArchive, tables: ArchiveTable[]): string {
	const lines = tables.map((table) => `- ${table.tableName} (table id ${table.id}): ${table.columnCount} columns. ${describeRowsLoaded(table)}.`);
	return [`${capitalised(describeArchive(archive))}, ${tables.length} tables:`, ...lines].join('\n');
}

/** One page of a table's rows, each with its place in the CSV and its fields by name. */
export function describeRowsPage(table: ArchiveTable, query: ArchiveRowsQuery, page: ArchiveRowsPage): string {
	const { rows, matchingRowCount } = page;
	const pageCount = archiveRowsPageCount(matchingRowCount);
	const matching = query.search === '' ? `${matchingRowCount} rows` : `${matchingRowCount} rows match "${query.search}"`;
	const opening = `${table.tableName}: ${matching}. Page ${query.pageNumber} of ${pageCount}.`;
	if (rows.length === 0) return `${opening} No rows on this page.`;
	return [opening, ...rows.map(describeRowInLine)].join('\n');
}

/** One row in full, every column in the table's order with the value the export gave it. */
export function describeRowInFull(table: ArchiveTable, row: ArchiveRow): string {
	const fields = table.columns.map(({ name }) => `- ${name}: ${row.fields[name] ?? ''}`);
	return [`${table.tableName}, row ${row.rowNumber} of its CSV:`, ...fields].join('\n');
}

function describeRowInLine(row: ArchiveRow): string {
	const fields = Object.entries(row.fields).map(([name, value]) => `${name}: ${value}`);
	return `- Row ${row.rowNumber}: ${fields.join('; ')}`;
}

function capitalised(text: string): string {
	return `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
}
