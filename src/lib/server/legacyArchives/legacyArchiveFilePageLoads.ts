import { error, redirect } from '@sveltejs/kit';
import { LegacyArchiveFileLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { archiveFolderAskedIn } from '$lib/legacyArchives/archiveFolderAddress';
import { isReadOnThePage, mayDownloadSqlFile } from '$lib/legacyArchives/sqlFileAccess';
import { pieceOpenings, readPieceText, signPieceLink } from './legacyArchivePieceLinks';
import { readArchivedFile, readContainersOf, readFilesIn, readFoldersIn } from './supabaseArchiveFiles';
import { readArchivedSqlFile, readSqlFilesOf } from './supabaseArchiveSqlFiles';
import { readArchiveById } from './supabaseArchiveRows';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { isUuid } from '$lib/data/isUuid';

type ArchiveEvent = { locals: App.Locals; params: { projectId: string; archiveId: string } };
type PieceEvent = { locals: App.Locals; params: { projectId: string; pieceId: string }; url: URL };

const httpStatus = { seeOther: 303, forbidden: 403, notFound: 404 } as const;

/** One folder of a container as a list of its folders and a page of its files; the archive's containers at the top. */
export async function loadArchiveFolderPage(event: ArchiveEvent & { url: URL }) {
	const { locals, url } = event;
	const { project, archive } = await reachArchive(event);
	const asked = archiveFolderAskedIn(url);
	if (asked === null) error(httpStatus.notFound, 'Folder not found');
	const containers = await readContainersOf(locals.supabase, [archive.id]);
	if (asked.container === '') return { project, archive, asked, containers, folders: [], files: [], fileCount: 0 };
	const place = { archiveId: archive.id, container: asked.container, folderPath: asked.folderPath };
	const folders = await readFoldersIn(locals.supabase, place);
	const { files, fileCount } = await readFilesIn(locals.supabase, place, asked.pageNumber);
	return { project, archive, asked, containers, folders, files, fileCount };
}

/** The archive's schema or README, read on the page. */
export async function loadSqlFileReading(event: ArchiveEvent & { params: { sqlFileId: string } }) {
	const { locals, params } = event;
	const { project, archive } = await reachArchive(event);
	const sqlFile = isUuid(params.sqlFileId) ? await readArchivedSqlFile(locals.supabase, params.sqlFileId) : null;
	const isReadable = sqlFile !== null && sqlFile.archiveId === archive.id && isReadOnThePage(sqlFile.fileName) && sqlFile.hasArrived;
	if (!isReadable) error(httpStatus.notFound, 'File not found');
	return { project, archive, sqlFile, text: await readPieceText(locals.supabase, archive, sqlFile.id) };
}

/** Sends the person to a stored file, opened or downloaded, through a link that expires within a minute. */
export async function openArchivedFile(event: PieceEvent): Promise<never> {
	const { locals, params, url } = event;
	await requireProjectAccess(locals, params.projectId);
	const file = isUuid(params.pieceId) ? await readArchivedFile(locals.supabase, params.pieceId) : null;
	const archive = file === null ? null : await readArchiveById(locals.supabase, file.archiveId);
	if (file === null || archive === null || archive.projectId !== params.projectId) error(httpStatus.notFound, 'File not found');
	const opening = url.searchParams.has(pieceOpenings.download) ? pieceOpenings.download : pieceOpenings.open;
	redirect(httpStatus.seeOther, await signPieceLink(locals.supabase, archive, file, opening, LegacyArchiveFileLimits.clickThroughLinkSeconds));
}

/** Sends the person to a kept SQL file to download; the database backup only to an administrator. */
export async function downloadArchivedSqlFile(event: PieceEvent): Promise<never> {
	const { locals, params } = event;
	await requireProjectAccess(locals, params.projectId);
	const sqlFile = isUuid(params.pieceId) ? await readArchivedSqlFile(locals.supabase, params.pieceId) : null;
	const archive = sqlFile === null ? null : await readArchiveById(locals.supabase, sqlFile.archiveId);
	if (sqlFile === null || archive === null || archive.projectId !== params.projectId) error(httpStatus.notFound, 'File not found');
	const { isAdmin } = await getProfileFlags(locals.supabase);
	if (!mayDownloadSqlFile(sqlFile.fileName, isAdmin)) error(httpStatus.forbidden, 'Only an administrator may download the database backup.');
	redirect(httpStatus.seeOther, await signPieceLink(locals.supabase, archive, sqlFile, pieceOpenings.download, LegacyArchiveFileLimits.clickThroughLinkSeconds));
}

/** The kept SQL files and the containers of every archive given, for the Legacy data tab. */
export async function readArchiveKeeping(locals: App.Locals, archiveIds: string[]) {
	const [containers, sqlFiles, profileFlags] = await Promise.all([
		readContainersOf(locals.supabase, archiveIds),
		readSqlFilesOf(locals.supabase, archiveIds),
		getProfileFlags(locals.supabase)
	]);
	return { containers, sqlFiles, isAdmin: profileFlags.isAdmin };
}

async function reachArchive({ locals, params }: ArchiveEvent) {
	const { project } = await requireProjectAccess(locals, params.projectId);
	const archive = isUuid(params.archiveId) ? await readArchiveById(locals.supabase, params.archiveId) : null;
	if (archive === null || archive.projectId !== project.id) error(httpStatus.notFound, 'Archive not found');
	return { project, archive };
}
