import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { listingOf, newestLockByProject, type ArchivedProjectListing } from '$lib/legacyArchives/jbb/projects/archivedProjectsListed';
import { ProjectTables, readRowsOfProject } from './archivedProjectsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** One project's settings as the portal kept them: the project, its retention, its contract and who it wrote to. */
export type ArchivedProjectSettings = {
	project: ArchivedProjectListing;
	retention: Record<string, string> | null;
	contract: Record<string, string> | null;
	amendments: Record<string, string>[];
	contacts: Record<string, string>[];
};

/** The project's settings, or none when the export kept no project with that id. */
export async function readArchivedProjectSettings(
	supabase: SupabaseClient,
	archive: LegacyArchive,
	projectId: string
): Promise<ArchivedProjectSettings | null> {
	const rowsOf = (tableName: string) => readRowsOfProject(supabase, archive, tableName, projectId);
	const [projects, claims, retentions, contracts, amendments, contacts] = await Promise.all(Object.values(ProjectTables).map(rowsOf));
	const [projectFields] = projects;
	if (projectFields === undefined) return null;
	const project = listingOf(archivedProjectOf(projectFields), newestLockByProject(claims), archive.exportBuiltAt);
	return { project, retention: retentions[0] ?? null, contract: contracts[0] ?? null, amendments, contacts };
}
