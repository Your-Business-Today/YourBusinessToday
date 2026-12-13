import { canReachProject, noReachableProject, reachableProject } from '../projectAccess';
import { describeArchivedTables, describeRowInFull, describeRowsPage, noReachableTable } from './describeLegacyArchiveReading';
import { readArchiveRowsQuery } from '$lib/legacyArchives/archiveRowsQuery';
import { readArchivedRow, readArchivedRowsPage, readArchivedTable, readArchivesOnProject, readTablesOfArchives } from '$lib/server/legacyArchives/supabaseArchiveReading';
import { readArchiveById } from '$lib/server/legacyArchives/supabaseArchiveRows';
import { readText } from '../actionTypes';
import type { ArchiveTable } from '$lib/server/legacyArchives/archiveTableRecord';
import type { McpCaller } from '../resolveMcpCaller';

type Input = Record<string, unknown>;

type TableStep = (caller: McpCaller, table: ArchiveTable, input: Input) => Promise<string>;

/** Every archive kept on a project the person is on, with its tables and their row counts. */
export async function listArchivedTables(caller: McpCaller, input: Input): Promise<string> {
	const project = await reachableProject(caller, readText(input, 'projectId'));
	if (project === null) return noReachableProject;
	const archives = await readArchivesOnProject(caller.supabase, project.id);
	const tables = await readTablesOfArchives(caller.supabase, archives.map(({ id }) => id));
	return describeArchivedTables(archives, tables);
}

export const readRowsPage = onReachableTable(async (caller, table, input) => {
	const query = readArchiveRowsQuery(input, table.columns.map(({ name }) => name));
	if (typeof query === 'string') return `Not read: ${query}.`;
	return describeRowsPage(table, query, await readArchivedRowsPage(caller.supabase, table, query));
});

export const readOneRow = onReachableTable(async (caller, table, input) => {
	const rowNumber = Number(input.rowNumber);
	const row = Number.isInteger(rowNumber) ? await readArchivedRow(caller.supabase, table, rowNumber) : null;
	if (row === null) return `${table.tableName} has no row ${readText(input, 'rowNumber')}: rows are numbered from 1 in the order of its CSV.`;
	return describeRowInFull(table, row);
});

function onReachableTable(step: TableStep): (caller: McpCaller, input: Input) => Promise<string> {
	return async (caller, input) => {
		const table = await readArchivedTable(caller.supabase, readText(input, 'tableId'));
		const archive = table === null ? null : await readArchiveById(caller.supabase, table.archiveId);
		if (table === null || archive === null || !canReachProject(caller, archive.projectId)) return noReachableTable;
		return step(caller, table, input);
	};
}
