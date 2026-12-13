import { jbbArchiveProject, madeUpJbbArchive, madeUpJbbArchiveId } from './madeUpJbbArchive';
import { madeUpStaffMember } from './madeUpStaffMember';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

/** A made-up export, its rows by the portal's table names. */
export type MadeUpExport = Record<string, Record<string, string>[]>;

const tableIdOf = (place: number) => `99999999-9999-4999-8999-0000000005${String(place).padStart(2, '0')}`;

const columnsOf = (rows: Record<string, string>[]) => [...new Set(rows.flatMap((row) => Object.keys(row)))];

/** The archive's project keeping a made-up export, each table loaded in full, with any stored files it carries. */
export function jbbArchiveHoldingOf(exportedTables: MadeUpExport, storedFiles: MadeUpRow[] = []): MadeUpData {
	const entries = Object.entries(exportedTables);
	const tableRows = entries.map(([tableName, rows], place) => ({
		id: tableIdOf(place),
		archive_id: madeUpJbbArchiveId,
		table_name: tableName,
		columns: columnsOf(rows).map((name) => ({ name, type: 'nvarchar(400)' })),
		declared_row_count: rows.length,
		loaded_row_count: rows.length,
		arrived_at: '2026-12-10T09:40:00Z',
		rows_loaded_at: '2026-12-10T09:50:00Z'
	}));
	const rowRows = entries.flatMap(([, rows], place) =>
		rows.map((fields, rowPlace) => ({
			archive_table_id: tableIdOf(place),
			row_number: rowPlace + 1,
			fields,
			row_words: Object.values(fields).join(' ').toLowerCase()
		}))
	);
	const tables = { projects: [jbbArchiveProject], legacy_archives: [madeUpJbbArchive], legacy_archive_tables: tableRows, legacy_archive_rows: rowRows, legacy_archive_files: storedFiles };
	return madeUpTogether(madeUpStaffMember, { tables });
}
