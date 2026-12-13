import { LegacyArchiveFileLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { canReachProject } from '../projectAccess';
import { describeContainers, describeFileLink, describeFolder, describeSql, noReachableFile } from './describeLegacyArchiveFiles';
import { isReadOnThePage, mayDownloadSqlFile } from '$lib/legacyArchives/sqlFileAccess';
import { noReachableArchive } from './describeLegacyArchive';
import { pieceOpenings, readPieceText, signPieceLink } from '$lib/server/legacyArchives/legacyArchivePieceLinks';
import { readArchivedFile, readContainersOf, readFilesIn, readFoldersIn } from '$lib/server/legacyArchives/supabaseArchiveFiles';
import { readArchiveById } from '$lib/server/legacyArchives/supabaseArchiveRows';
import { readSqlFilesOf } from '$lib/server/legacyArchives/supabaseArchiveSqlFiles';
import { readText } from '../actionTypes';
import type { ArchivedSqlFile } from '$lib/server/legacyArchives/archivedFileRecord';
import type { LegacyArchive } from '$lib/server/legacyArchives/legacyArchiveRecord';
import type { McpCaller } from '../resolveMcpCaller';

type Input = Record<string, unknown>;

const secondsInMinute = 60;
const { connectorLinkSeconds } = LegacyArchiveFileLimits;

/** The archive's containers, or one folder of a container with its folders and a page of its files. */
export async function listArchivedFiles(caller: McpCaller, input: Input): Promise<string> {
	const archive = await reachableArchive(caller, readText(input, 'archiveId'));
	if (archive === null) return noReachableArchive;
	const container = readText(input, 'container');
	if (container === '') return describeContainersOf(caller, archive.id);
	const pageNumber = Number(input.pageNumber ?? 1);
	const isPageNumber = Number.isInteger(pageNumber) && pageNumber >= 1;
	if (!isPageNumber) return 'Not read: pageNumber must be a whole number from 1.';
	const place = { archiveId: archive.id, container, folderPath: readText(input, 'folder') };
	const folders = await readFoldersIn(caller.supabase, place);
	return describeFolder(place, folders, await readFilesIn(caller.supabase, place, pageNumber), pageNumber);
}

async function describeContainersOf(caller: McpCaller, archiveId: string): Promise<string> {
	const containers = await readContainersOf(caller.supabase, [archiveId]);
	return describeContainers(containers);
}

/** A link to one stored file that lasts ten minutes. */
export async function linkArchivedFile(caller: McpCaller, input: Input): Promise<string> {
	const file = await readArchivedFile(caller.supabase, readText(input, 'fileId'));
	const archive = file === null ? null : await reachableArchive(caller, file.archiveId);
	if (file === null || archive === null) return noReachableFile;
	const opening = input.download === true ? pieceOpenings.download : pieceOpenings.open;
	const link = await signPieceLink(caller.supabase, archive, file, opening, connectorLinkSeconds);
	return describeFileLink(file, link, connectorLinkSeconds / secondsInMinute);
}

/** The kept SQL files, the schema and README in full, and the backup's link for an administrator alone. */
export async function readArchivedSql(caller: McpCaller, input: Input): Promise<string> {
	const archive = await reachableArchive(caller, readText(input, 'archiveId'));
	if (archive === null) return noReachableArchive;
	const sqlFiles = (await readSqlFilesOf(caller.supabase, [archive.id])).filter(({ hasArrived }) => hasArrived);
	const readable = sqlFiles.filter(({ fileName }) => isReadOnThePage(fileName));
	const readings = await Promise.all(readable.map(async (sqlFile) => `${sqlFile.fileName}:\n\n${await readPieceText(caller.supabase, archive, sqlFile.id)}`));
	return describeSql(archive, sqlFiles, readings, await backupLinkFor(caller, archive, sqlFiles));
}

async function backupLinkFor(caller: McpCaller, archive: LegacyArchive, sqlFiles: ArchivedSqlFile[]): Promise<string> {
	const backup = sqlFiles.find(({ fileName }) => !isReadOnThePage(fileName));
	if (backup === undefined) return 'The database backup has not arrived.';
	if (!mayDownloadSqlFile(backup.fileName, caller.isAdmin)) return `Only an administrator may download ${backup.fileName}.`;
	const link = await signPieceLink(caller.supabase, archive, backup, pieceOpenings.download, connectorLinkSeconds);
	return `${backup.fileName}, for the next ${connectorLinkSeconds / secondsInMinute} minutes: ${link}`;
}

async function reachableArchive(caller: McpCaller, archiveId: string): Promise<LegacyArchive | null> {
	const archive = await readArchiveById(caller.supabase, archiveId);
	if (archive === null || !canReachProject(caller, archive.projectId)) return null;
	return archive;
}
