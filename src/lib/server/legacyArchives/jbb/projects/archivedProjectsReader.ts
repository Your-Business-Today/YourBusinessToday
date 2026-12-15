import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectListings, type ArchivedProjectListing } from '$lib/legacyArchives/jbb/projects/archivedProjectsListed';
import { readArchivedTableRows } from '../../supabaseArchivedTableRows';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The export's tables a project's pages read, by the names the portal's export gave them. */
export const ProjectTables = {
	projects: 'Projects',
	valuationClaims: 'ValuationClaims',
	retentions: 'ProjectRetentions',
	contracts: 'ProjectContracts',
	contractAmendments: 'ProjectContractAmendments',
	contacts: 'ProjectContacts'
} as const;

/** Every project the export kept, with its next valuation as at the export, in the portal's work order. */
export async function readProjectsListedIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedProjectListing[]> {
	const [projectRows, claimRows] = await Promise.all([
		readArchivedTableRows(supabase, archive.id, ProjectTables.projects),
		readArchivedTableRows(supabase, archive.id, ProjectTables.valuationClaims)
	]);
	return archivedProjectListings(fieldsOf(projectRows), fieldsOf(claimRows), archive.exportBuiltAt);
}

/** The rows of the archive's table that belong to one project. */
export async function readRowsOfProject(supabase: SupabaseClient, archive: LegacyArchive, tableName: string, projectId: string) {
	const rows = await readArchivedTableRows(supabase, archive.id, tableName);
	return fieldsOf(rows).filter((fields) => fields.ProjectId === projectId);
}

/** One project's row as the export kept it; none for no such project. */
export async function readProjectFieldsOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const rows = await readArchivedTableRows(supabase, archive.id, ProjectTables.projects);
	return fieldsOf(rows).find((fields) => fields.ProjectId === projectId) ?? null;
}

function fieldsOf(rows: { fields: Record<string, string> }[]): Record<string, string>[] {
	return rows.map(({ fields }) => fields);
}
