import type { KeptSqlFileName } from '$lib/legacyArchives/legacyArchiveLimits';

/** One stored file of the shut-down system: its container, the folder and name it was kept under, its size and fingerprint. */
export type ArchivedFile = {
	id: string;
	archiveId: string;
	container: string;
	filePath: string;
	folderPath: string;
	fileName: string;
	byteCount: number;
	sha256: string;
	hasArrived: boolean;
};

/** One of the files that keep the SQL: the database backup, its schema or the export's README. */
export type ArchivedSqlFile = { id: string; archiveId: string; fileName: KeptSqlFileName; byteCount: number; sha256: string; hasArrived: boolean };

/** One folder of a container that holds files, at any depth. */
export type ArchivedFolder = { container: string; folderPath: string };

export const archivedFileColumns = 'id, archive_id, container, file_path, folder_path, byte_count, sha256, arrived_at';
export const archivedSqlFileColumns = 'id, archive_id, file_name, byte_count, sha256, arrived_at';
export const archivedFolderColumns = 'container, folder_path';

/** A stored file from its row. */
export function parseArchivedFile(row: Record<string, unknown>): ArchivedFile {
	const filePath = String(row.file_path);
	return {
		id: String(row.id),
		archiveId: String(row.archive_id),
		container: String(row.container),
		filePath,
		folderPath: String(row.folder_path ?? ''),
		fileName: filePath.split('/').pop() ?? filePath,
		byteCount: Number(row.byte_count),
		sha256: String(row.sha256),
		hasArrived: row.arrived_at !== null
	};
}

/** A kept SQL file from its row. */
export function parseArchivedSqlFile(row: Record<string, unknown>): ArchivedSqlFile {
	return {
		id: String(row.id),
		archiveId: String(row.archive_id),
		fileName: row.file_name as KeptSqlFileName,
		byteCount: Number(row.byte_count),
		sha256: String(row.sha256),
		hasArrived: row.arrived_at !== null
	};
}

/** A folder from its row. */
export function parseArchivedFolder(row: Record<string, unknown>): ArchivedFolder {
	return { container: String(row.container), folderPath: String(row.folder_path ?? '') };
}

