import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { projectActivityOf } from '$lib/legacyArchives/jbb/activity/projectActivity';
import { readProjectFieldsOf, readRowsOfProject } from '../projects/archivedProjectsReader';
import { readStaffNamesIn } from './staffNamesReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The export's tables a project's activity is read from, by the names the portal's export gave them. */
export const ActivityTables = {
	auditEvents: 'AuditEvents',
	requests: 'Requests',
	variations: 'VariationOrders',
	siteInstructions: 'SiteInstructions',
	claims: 'ValuationInvoices'
} as const;

/** Everything recorded on a project, newest first; none for no such project. */
export async function readProjectActivityOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const projectFields = await readProjectFieldsOf(supabase, archive, projectId);
	if (projectFields === null) return null;
	const rowsOf = (table: string) => readRowsOfProject(supabase, archive, table, projectId);
	const [auditEvents, requests, variations, siteInstructions, claims, staffNames] = await Promise.all([
		rowsOf(ActivityTables.auditEvents),
		rowsOf(ActivityTables.requests),
		rowsOf(ActivityTables.variations),
		rowsOf(ActivityTables.siteInstructions),
		rowsOf(ActivityTables.claims),
		readStaffNamesIn(supabase, archive)
	]);
	const lines = projectActivityOf({ project: projectFields, auditEvents, requests, variations, siteInstructions, claims }, staffNames);
	return { project: archivedProjectOf(projectFields), lines };
}
