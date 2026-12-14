import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedProgressUpdateOf, newestFirst } from '$lib/legacyArchives/jbb/progress/archivedProgressUpdate';
import type { SiteNotesOnSite } from '$lib/legacyArchives/jbb/progress/siteNotes';
import { ProjectTables } from '../projects/archivedProjectsReader';
import { withPhotosAndNames } from './archivedProgressReader';
import { ProgressTables, readFieldsOf } from './progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Every day's site notes the export kept, across the sites, newest first. */
export async function readSiteNotes(supabase: SupabaseClient, archive: LegacyArchive): Promise<SiteNotesOnSite[]> {
	const [projectRows, updateRows] = await Promise.all([
		readFieldsOf(supabase, archive.id, ProjectTables.projects),
		readFieldsOf(supabase, archive.id, ProgressTables.updates)
	]);
	const projects = new Map(projectRows.map((fields) => [fields.ProjectId ?? '', archivedProjectOf(fields)]));
	const siteNotes = updateRows.map(archivedProgressUpdateOf).filter((update) => update.isSiteNotes);
	const withPhotos = await withPhotosAndNames(supabase, archive, siteNotes);
	const onSites = withPhotos.map((update) => {
		const project = projects.get(update.projectId);
		return { ...update, siteName: project?.name ?? '', siteReference: project?.reference ?? '' };
	});
	return newestFirst(onSites);
}
