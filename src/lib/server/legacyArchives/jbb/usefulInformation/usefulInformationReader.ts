import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { usefulInformationNotesOf } from '$lib/legacyArchives/jbb/usefulInformation/usefulInformationNotes';
import { readProjectFieldsOf, readRowsOfProject } from '../projects/archivedProjectsReader';
import { readStaffNamesIn } from '../activity/staffNamesReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const usefulInformationNotes = 'UsefulInformationNotes';

/** A project's useful information, newest first; none for no such project. */
export async function readUsefulInformationOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const projectFields = await readProjectFieldsOf(supabase, archive, projectId);
	if (projectFields === null) return null;
	const [notes, staffNames] = await Promise.all([readRowsOfProject(supabase, archive, usefulInformationNotes, projectId), readStaffNamesIn(supabase, archive)]);
	return { project: archivedProjectOf(projectFields), notes: usefulInformationNotesOf(notes, staffNames) };
}
