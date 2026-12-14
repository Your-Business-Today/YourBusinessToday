import { error } from '@sveltejs/kit';
import { archiveRowsAskedIn, archiveRowsPageCount, readArchiveRowsQuery } from '$lib/legacyArchives/archiveRowsQuery';
import { readArchivedRow, readArchivedRowsPage, readArchivedTable, readArchivesOnProject, readTablesOfArchives } from './supabaseArchiveReading';
import { readArchiveById } from './supabaseArchiveRows';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { isUuid } from '$lib/data/isUuid';
import { readArchiveKeeping } from './legacyArchiveFilePageLoads';
import { readFilesNamedByRow } from './rowFileLinks';
import type { ArchivedContainer } from './supabaseArchiveFiles';
import type { ArchivedSqlFile } from './archivedFileRecord';
import type { ArchiveTable } from './archiveTableRecord';
import type { LegacyArchive } from './legacyArchiveRecord';
import type { Project } from '$lib/server/projects/projectRecord';

/** One archive kept on the project, with its tables, the containers of its stored files and its kept SQL files. */
export type ArchiveOnShelf = { archive: LegacyArchive; tables: ArchiveTable[]; containers: ArchivedContainer[]; sqlFiles: ArchivedSqlFile[] };

type ProjectEvent = { locals: App.Locals; params: { projectId: string } };
type TableEvent = { locals: App.Locals; params: { projectId: string; tableId: string } };

const notFound = 404;
const notReadable = 400;

/** The project's Legacy data tab: every archive it keeps, each with its tables and their row counts. */
export async function loadLegacyDataShelf({ locals, params }: ProjectEvent): Promise<{ project: Project; shelf: ArchiveOnShelf[]; isAdmin: boolean }> {
	const { project } = await requireProjectAccess(locals, params.projectId);
	const archives = await readArchivesOnProject(locals.supabase, project.id);
	const archiveIds = archives.map(({ id }) => id);
	const tables = await readTablesOfArchives(locals.supabase, archiveIds);
	const { containers, sqlFiles, isAdmin } = await readArchiveKeeping(locals, archiveIds);
	const isOf = (archive: LegacyArchive) => (piece: { archiveId: string }) => piece.archiveId === archive.id;
	const shelf = archives.map((archive) => ({ archive, tables: tables.filter(isOf(archive)), containers: containers.filter(isOf(archive)), sqlFiles: sqlFiles.filter(isOf(archive)) }));
	return { project, shelf, isAdmin };
}

/** One archived table as a page of its rows, sorted and searched as the address asks. */
export async function loadArchivedTablePage(event: TableEvent & { url: URL }) {
	const { locals, url } = event;
	const { project, table, archive } = await reachArchivedTable(event);
	const query = readArchiveRowsQuery(archiveRowsAskedIn(url), table.columnNames);
	if (typeof query === 'string') error(notReadable, query);
	const page = await readArchivedRowsPage(locals.supabase, table, query);
	return { project, archive, table, query, rows: page.rows, matchingRowCount: page.matchingRowCount, pageCount: archiveRowsPageCount(page.matchingRowCount) };
}

/** One row of an archived table in full. */
export async function loadArchivedRowPage(event: TableEvent & { params: { rowNumber: string } }) {
	const { locals, params } = event;
	const { project, table, archive } = await reachArchivedTable(event);
	const rowNumber = Number(params.rowNumber);
	const row = Number.isInteger(rowNumber) ? await readArchivedRow(locals.supabase, table, rowNumber) : null;
	if (row === null) error(notFound, 'Row not found');
	return { project, archive, table, row, filesNamed: await readFilesNamedByRow(locals.supabase, archive.id, row) };
}

async function reachArchivedTable({ locals, params }: TableEvent) {
	const { project } = await requireProjectAccess(locals, params.projectId);
	const table = isUuid(params.tableId) ? await readArchivedTable(locals.supabase, params.tableId) : null;
	const archive = table === null ? null : await readArchiveById(locals.supabase, table.archiveId);
	if (table === null || archive === null || archive.projectId !== project.id) error(notFound, 'Table not found');
	return { project, table, archive };
}
