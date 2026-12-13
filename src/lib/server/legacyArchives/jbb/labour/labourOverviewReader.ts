import type { SupabaseClient } from '@supabase/supabase-js';
import { labourOverviewOf, type LabourOverview } from '$lib/legacyArchives/jbb/labour/labourOverview';
import { keptDayOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
import { monthToOpen } from '$lib/legacyArchives/jbb/labour/labourMonths';
import { readFieldsOf } from '../progress/progressTables';
import { ProjectTables } from '../projects/archivedProjectsReader';
import { LabourTables } from './labourTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The labour overview for the month asked for, else the month of the newest timesheet kept. */
export async function readLabourOverview(supabase: SupabaseClient, archive: LegacyArchive, askedMonth: string | null): Promise<LabourOverview | null> {
	const read = (table: string) => readFieldsOf(supabase, archive.id, table);
	const [workers, timesheets, absences, contracts, signOffs, costCentres, projects] = await Promise.all([
		read(LabourTables.workers),
		read(LabourTables.timesheets),
		read(LabourTables.absences),
		read(LabourTables.contracts),
		read(LabourTables.signOffs),
		read(LabourTables.costCentres),
		read(ProjectTables.projects)
	]);
	const month = monthToOpen(askedMonth, timesheets.map((fields) => keptDayOf(fields.WorkedOn)), archive.exportBuiltAt);
	if (month === null) return null;
	return labourOverviewOf({ workers, timesheets, absences, contracts, signOffs, costCentres, projects }, month);
}
