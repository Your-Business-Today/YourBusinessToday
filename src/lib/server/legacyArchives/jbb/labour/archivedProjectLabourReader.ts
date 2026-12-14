import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedTimesheetOf, timesheetsInDayOrder } from '$lib/legacyArchives/jbb/labour/archivedTimesheet';
import { archivedAttendanceOf, registerNewestFirst } from '$lib/legacyArchives/jbb/labour/siteAttendance';
import { isInWeek, mondayOf, weekToOpen } from '$lib/legacyArchives/jbb/labour/labourWeeks';
import { siteWorkersOf } from '$lib/legacyArchives/jbb/labour/siteWorkers';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { readWorkersIn } from './archivedWorkersReader';
import { LabourTables } from './labourTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** A project's Labour tab for one week: its timesheets, the site's workers and its register; none when no such project was kept. */
export async function readLabourOfProject(supabase: SupabaseClient, archive: LegacyArchive, projectId: string, askedWeek: string | null) {
	const [projectRows, timesheetRows, attendanceRows, exclusionRows, workers] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, LabourTables.timesheets, projectId),
		readRowsOfProject(supabase, archive, LabourTables.attendances, projectId),
		readRowsOfProject(supabase, archive, LabourTables.exclusions, projectId),
		readWorkersIn(supabase, archive)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) return null;
	const workerNames = new Map(workers.map((worker) => [worker.workerId, worker.name]));
	const timesheets = timesheetRows.map((fields) => archivedTimesheetOf(fields, workerNames));
	const week = weekToOpen(askedWeek, timesheets.map((timesheet) => timesheet.workedOn)) ?? mondayOf(archive.exportBuiltAt);
	const thisWeek = timesheets.filter((timesheet) => week !== null && isInWeek(timesheet.workedOn, week));
	return {
		project: archivedProjectOf(projectFields),
		week,
		timesheets: timesheetsInDayOrder(thisWeek),
		siteWorkers: siteWorkersOf(workers, exclusionRows),
		register: registerNewestFirst(attendanceRows.map((fields) => archivedAttendanceOf(fields, workerNames)))
	};
}
