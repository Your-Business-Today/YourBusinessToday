import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { financialsOf } from '$lib/legacyArchives/jbb/financials/financialsLines';
import { unpackagedScopeOf } from '$lib/legacyArchives/jbb/financials/unpackagedScope';
import type { FinancialsExport } from '$lib/legacyArchives/jbb/financials/financialsExport';
import { readRowsOfProject } from '../projects/archivedProjectsReader';
import { readFieldsOf } from '../progress/progressTables';
import { FinancialsTables, ProjectScopedTables } from './financialsTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

type TableKey = keyof typeof FinancialsTables;

/** A project's Financials tab as the portal showed it; none for no such project. */
export async function readFinancialsOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const read = (tableName: string) =>
		ProjectScopedTables.has(tableName)
			? readRowsOfProject(supabase, archive, tableName, projectId)
			: readFieldsOf(supabase, archive.id, tableName);
	const keys = Object.keys(FinancialsTables) as TableKey[];
	const tables = await Promise.all(keys.map((key) => read(FinancialsTables[key])));
	const rowsOf = Object.fromEntries(keys.map((key, index) => [key, tables[index]])) as Record<TableKey, Record<string, string>[]>;
	const { projects, ...kept } = rowsOf;
	const [projectFields] = projects;
	if (projectFields === undefined) return null;
	const financialsExport: FinancialsExport = { projectId, ...kept };
	const project = archivedProjectOf(projectFields);
	return { project, financials: financialsOf(financialsExport), unpackaged: unpackagedScopeOf(financialsExport, project.reference) };
}
