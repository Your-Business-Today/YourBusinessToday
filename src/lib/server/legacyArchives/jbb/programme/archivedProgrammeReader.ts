import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProgrammeOf } from '$lib/legacyArchives/jbb/programme/archivedProgramme';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { readFieldsOf } from '../progress/progressTables';
import { RequestTables } from '../requests/archivedRequestsReader';
import { VariationTables } from '../variations/archivedVariationsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The export's tables the programme page reads, by the names the portal's export gave them. */
export const ProgrammeTables = {
	tasks: 'ProgrammeTasks',
	links: 'ProgrammeTaskLinks',
	baselines: 'ProgrammeBaselines',
	baselineTasks: 'ProgrammeBaselineTasks',
	costCentres: 'ProgrammeTaskCostCentres',
	variationEffects: 'ProgrammeVariationEffects',
	lads: 'LadClaims'
} as const;

/** A project's programme page: the project and its programme as at the export; none when the export kept no such project. */
export async function readProgrammeOfProject(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const ofProject = (tableName: string) => readRowsOfProject(supabase, archive, tableName, projectId);
	const [projectRows, tasks, links, baselines, baselineTasks, costCentres, variationEffects, variations, requests, lads] = await Promise.all([
		ofProject(ProjectTables.projects),
		ofProject(ProgrammeTables.tasks),
		ofProject(ProgrammeTables.links),
		ofProject(ProgrammeTables.baselines),
		readFieldsOf(supabase, archive.id, ProgrammeTables.baselineTasks),
		ofProject(ProgrammeTables.costCentres),
		ofProject(ProgrammeTables.variationEffects),
		ofProject(VariationTables.variations),
		ofProject(RequestTables.requests),
		ofProject(ProgrammeTables.lads)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) return null;
	const rows = { tasks, links, baselines, baselineTasks, costCentres, variationEffects, variations, requests, lads };
	return { project: archivedProjectOf(projectFields), programme: archivedProgrammeOf(rows, archive.exportBuiltAt) };
}
