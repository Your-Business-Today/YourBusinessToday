import type { SupabaseClient } from '@supabase/supabase-js';
import { keptDayOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
import { mondayOf, weekToOpen } from '$lib/legacyArchives/jbb/labour/labourWeeks';
import { weekPlanOf, type WeekPlan } from '$lib/legacyArchives/jbb/labour/weekPlan';
import { readFieldsOf } from '../progress/progressTables';
import { LabourTables } from './labourTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The week planner for the week asked for, else the week of the newest timesheet kept. */
export async function readWeekPlan(supabase: SupabaseClient, archive: LegacyArchive, askedWeek: string | null): Promise<WeekPlan | null> {
	const [workers, timesheets, absences] = await Promise.all([
		readFieldsOf(supabase, archive.id, LabourTables.workers),
		readFieldsOf(supabase, archive.id, LabourTables.timesheets),
		readFieldsOf(supabase, archive.id, LabourTables.absences)
	]);
	const week = weekToOpen(askedWeek, timesheets.map((fields) => keptDayOf(fields.WorkedOn))) ?? mondayOf(archive.exportBuiltAt);
	if (week === null) return null;
	return weekPlanOf({ workers, timesheets, absences }, week);
}
