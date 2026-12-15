import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { calendarEventsOf } from '$lib/legacyArchives/jbb/calendar/calendarEvents';
import { ProjectTables, readProjectFieldsOf, readRowsOfProject } from '../projects/archivedProjectsReader';
import { readFieldsOf } from '../progress/progressTables';
import { readStaffNamesIn } from '../activity/staffNamesReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const calendarEvents = 'CalendarEvents';

/** One project's calendar; none for no such project. */
export async function readProjectCalendarOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const projectFields = await readProjectFieldsOf(supabase, archive, projectId);
	if (projectFields === null) return null;
	const [events, staffNames] = await Promise.all([readRowsOfProject(supabase, archive, calendarEvents, projectId), readStaffNamesIn(supabase, archive)]);
	return { project: archivedProjectOf(projectFields), events: calendarEventsOf(events, new Map(), staffNames) };
}

/** The company calendar: company events beside every project's, each project's named. */
export async function readCompanyCalendarIn(supabase: SupabaseClient, archive: LegacyArchive) {
	const [events, projects, staffNames] = await Promise.all([
		readFieldsOf(supabase, archive.id, calendarEvents),
		readFieldsOf(supabase, archive.id, ProjectTables.projects),
		readStaffNamesIn(supabase, archive)
	]);
	const projectNames = new Map(projects.map((project) => [project.ProjectId ?? '', project.Name ?? '']));
	return calendarEventsOf(events, projectNames, staffNames);
}
