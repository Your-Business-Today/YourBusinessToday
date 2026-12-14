import { describeByteCount } from '$lib/data/taskAttachmentRules';
import { folderPageCount } from '$lib/legacyArchives/archiveFolderAddress';
import { formatBritishDate } from '$lib/data/britishDate';
import type { ArchivedFile, ArchivedFolder, ArchivedSqlFile } from '$lib/server/legacyArchives/archivedFileRecord';
import type { ArchivedContainer, ArchivedFilesPage, FolderPlace } from '$lib/server/legacyArchives/supabaseArchiveFiles';
import type { LegacyArchive } from '$lib/server/legacyArchives/legacyArchiveRecord';

export const legacyArchiveFileActionNames = {
	files: 'list_legacy_archive_files',
	link: 'get_legacy_archive_file_link',
	sql: 'read_legacy_archive_sql'
} as const;

export const noReachableFile = `No stored file of an archive on a project you are on has that id. Call ${legacyArchiveFileActionNames.files} for the archive's files.`;

/** The archive's containers, each with its file count. */
export function describeContainers(containers: ArchivedContainer[]): string {
	if (containers.length === 0) return 'The export declared no stored files.';
	const lines = containers.map(({ container, fileCount }) => `- ${container}: ${fileCount} files`);
	return [`Containers, each opened by giving its name as container:`, ...lines].join('\n');
}

/** One folder: the folders in it and a page of its files, each with its id. */
export function describeFolder(place: FolderPlace, folders: ArchivedFolder[], page: ArchivedFilesPage, pageNumber: number): string {
	const where = place.folderPath === '' ? `the top of ${place.container}` : `${place.container}/${place.folderPath}`;
	const folderLines = folders.map(({ folderPath }) => `- folder ${folderPath}`);
	const fileLines = page.files.map(describeFileInLine);
	const pages = `Files page ${pageNumber} of ${folderPageCount(page.fileCount)}, ${page.fileCount} files in all.`;
	return [`In ${where}: ${folders.length} folders. ${pages}`, ...folderLines, ...fileLines].join('\n');
}

/** A link to one stored file, and how long it lasts. */
export function describeFileLink(file: ArchivedFile, link: string, lifetimeMinutes: number): string {
	return `${file.container}/${file.filePath} (${describeByteCount(file.byteCount)}), for the next ${lifetimeMinutes} minutes: ${link}`;
}

/** The kept SQL files with their sizes and fingerprints, the schema and README in full, and the backup's link or why there is none. */
export function describeSql(archive: LegacyArchive, sqlFiles: ArchivedSqlFile[], readings: string[], backupLink: string): string {
	const built = `The SQL kept for ${archive.sourceSystem}'s export ${archive.exportReference}, built ${formatBritishDate(archive.exportBuiltAt)}:`;
	const lines = sqlFiles.map(({ fileName, byteCount, sha256 }) => `- ${fileName}: ${describeByteCount(byteCount)}, SHA-256 ${sha256}`);
	return [built, ...lines, backupLink, ...readings].join('\n\n');
}

function describeFileInLine(file: ArchivedFile): string {
	return `- file ${file.fileName} (file id ${file.id}), ${describeByteCount(file.byteCount)}`;
}
