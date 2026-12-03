import { LegacyArchiveLimits } from './legacyArchiveLimits';
import { asRecord, checkPieceFingerprint, nameWithin, textWithin } from './manifestFieldChecks';
import { exportPathOf, type ManifestColumn, type ManifestTable } from './legacyArchiveManifest';
import { isWholeNumberWithin } from '$lib/data/fieldChecks';

const { longestTableName, longestColumnName, longestColumnType, mostColumns, mostDeclaredRows } = LegacyArchiveLimits;

const tableRefusal = `each of tables must be a record whose name is at most ${longestTableName} characters with no /`;
const columnsRefusal = `columns must be a list of at most ${mostColumns}, each a name of 1 to ${longestColumnName} characters and a type of at most ${longestColumnType}`;
const rowCountRefusal = `rowCount must be a whole number of rows from 0 up to ${mostDeclaredRows}`;

/** One exported table as the export declares it, or the sentence refusing it by its place in the export. */
export function validateManifestTable(raw: unknown): ManifestTable | string {
	const table = asRecord(raw);
	const name = table === null ? null : nameWithin(table.name, longestTableName);
	if (table === null || name === null) return tableRefusal;
	const exportPath = exportPathOf.table({ name });
	const columns = validateColumns(table.columns);
	if (columns === null) return `${exportPath}: ${columnsRefusal}`;
	if (!isWholeNumberWithin(table.rowCount, 0, mostDeclaredRows)) return `${exportPath}: ${rowCountRefusal}`;
	const fingerprint = checkPieceFingerprint(table, exportPath);
	if (typeof fingerprint === 'string') return fingerprint;
	return { name, columns, rowCount: table.rowCount, ...fingerprint };
}

function validateColumns(raw: unknown): ManifestColumn[] | null {
	if (!Array.isArray(raw) || raw.length > mostColumns) return null;
	const columns = raw.map(validateColumn);
	if (columns.some((column) => column === null)) return null;
	return columns as ManifestColumn[];
}

function validateColumn(raw: unknown): ManifestColumn | null {
	const column = asRecord(raw);
	if (column === null) return null;
	const name = textWithin(column.name, 1, longestColumnName);
	const type = textWithin(column.type, 0, longestColumnType);
	if (name === null || type === null) return null;
	return { name, type };
}
