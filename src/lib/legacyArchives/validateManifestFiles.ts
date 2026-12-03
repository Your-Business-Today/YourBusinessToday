import { LegacyArchiveLimits, keptSqlFileNames, type KeptSqlFileName } from './legacyArchiveLimits';
import { asRecord, checkPieceFingerprint, nameWithin, textWithin } from './manifestFieldChecks';
import { exportPathOf, type ManifestFile, type ManifestSqlFile } from './legacyArchiveManifest';

const { longestContainer, longestFilePath } = LegacyArchiveLimits;

const fileRefusal =
	`each of files must be a record with a container of at most ${longestContainer} characters with no / ` +
	`and a path of 1 to ${longestFilePath} characters`;
const sqlFileRefusal = `each of sqlFiles must be a record whose name is one of ${keptSqlFileNames.join(', ')}`;

/** One stored file as the export declares it, or the sentence refusing it by its place in the export. */
export function validateManifestFile(raw: unknown): ManifestFile | string {
	const file = asRecord(raw);
	if (file === null) return fileRefusal;
	const container = nameWithin(file.container, longestContainer);
	const path = textWithin(file.path, 1, longestFilePath);
	if (container === null || path === null) return fileRefusal;
	const fingerprint = checkPieceFingerprint(file, exportPathOf.file({ container, path }));
	if (typeof fingerprint === 'string') return fingerprint;
	return { container, path, ...fingerprint };
}

/** One of the files that keep the SQL, or the sentence refusing it. */
export function validateManifestSqlFile(raw: unknown): ManifestSqlFile | string {
	const sqlFile = asRecord(raw);
	const name = sqlFile?.name as KeptSqlFileName;
	if (sqlFile === null || !keptSqlFileNames.includes(name)) return sqlFileRefusal;
	const fingerprint = checkPieceFingerprint(sqlFile, exportPathOf.sqlFile({ name }));
	if (typeof fingerprint === 'string') return fingerprint;
	return { name, ...fingerprint };
}
