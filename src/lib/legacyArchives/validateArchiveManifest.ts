import { LegacyArchiveLimits, keptSqlFileNames } from './legacyArchiveLimits';
import { asRecord, firstRepeated } from './manifestFieldChecks';
import { exportPathOf, type ArchiveManifest } from './legacyArchiveManifest';
import { validateManifestFile, validateManifestSqlFile } from './validateManifestFiles';
import { validateManifestTable } from './validateManifestTables';

const { mostPieces } = LegacyArchiveLimits;

const shapeRefusal = 'the manifest must be a record holding the lists tables, files and sqlFiles';
const sizeRefusal = `the manifest may declare at most ${mostPieces} pieces in all`;

/** What the export declares, every value checked against its column, or the first that does not fit. */
export function validateArchiveManifest(raw: unknown): ArchiveManifest | string {
	const manifest = asRecord(raw);
	const { tables, files, sqlFiles } = manifest ?? {};
	const isShaped = Array.isArray(tables) && Array.isArray(files) && Array.isArray(sqlFiles);
	if (!isShaped) return shapeRefusal;
	if (tables.length + files.length + sqlFiles.length > mostPieces) return sizeRefusal;
	const checked = {
		tables: tables.map(validateManifestTable),
		files: files.map(validateManifestFile),
		sqlFiles: sqlFiles.map(validateManifestSqlFile)
	};
	const refusal = [...checked.tables, ...checked.files, ...checked.sqlFiles].find((piece) => typeof piece === 'string');
	if (refusal !== undefined) return refusal;
	return checkWholeness(checked as ArchiveManifest);
}

function checkWholeness(manifest: ArchiveManifest): ArchiveManifest | string {
	const exportPaths = [
		...manifest.tables.map(exportPathOf.table),
		...manifest.files.map(exportPathOf.file),
		...manifest.sqlFiles.map(exportPathOf.sqlFile)
	];
	const repeated = firstRepeated(exportPaths);
	if (repeated !== null) return `${repeated} is declared twice`;
	const declaredSqlNames = manifest.sqlFiles.map((sqlFile) => sqlFile.name as string);
	const absent = keptSqlFileNames.find((name) => !declaredSqlNames.includes(name));
	if (absent !== undefined) return `the export declares no ${absent}, and the SQL is never archived without it`;
	return manifest;
}
