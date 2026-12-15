import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedVariationOf, inRegisterOrder } from '$lib/legacyArchives/jbb/variations/archivedVariation';
import { variationRequestsOf } from '$lib/legacyArchives/jbb/variations/variationRequests';
import type { VariationRow } from '$lib/legacyArchives/jbb/variations/variationRegister';
import { RequestTables } from '../requests/archivedRequestsReader';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The export's tables the variation pages read, by the names the portal's export gave them. */
export const VariationTables = {
	variations: 'VariationOrderQuotes',
	messages: 'VariationOrderMessages',
	valuationLines: 'ValuationLineItems',
	subcontractors: 'Subcontractors'
} as const;

/** A project and its variations highest number first, each with the request it came from; none when the export kept no such project. */
export async function readVariationsOfProject(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const [projectRows, variationRows, requestRows] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, VariationTables.variations, projectId),
		readRowsOfProject(supabase, archive, RequestTables.requests, projectId)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) return null;
	const requests = variationRequestsOf(requestRows, archive.exportBuiltAt);
	const variations = inRegisterOrder(variationRows.map(archivedVariationOf));
	const rows: VariationRow[] = variations.map((variation) => ({ ...variation, request: requests.get(variation.requestId) ?? null }));
	return { project: archivedProjectOf(projectFields), variations: rows };
}
