import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { activeCaseOf, archivedBuildingControlCaseOf } from '$lib/legacyArchives/jbb/buildingControl/buildingControlCase';
import { caseFilesOf, inspectionFilesOf } from '$lib/legacyArchives/jbb/buildingControl/buildingControlFiles';
import { archivedInspectionOf, filesTextOf, inspectionsInStageOrder } from '$lib/legacyArchives/jbb/buildingControl/buildingControlInspections';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { BuildingControlTables } from './buildingControlTables';
import { readBuildingControlFilesOf } from './buildingControlFilesReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** A project's building control: its case, the documents on the case and every inspection stage. */
export async function loadBuildingControl(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string) {
	if (archive === null) error(notFound, noSuchProject);
	const read = (tableName: string) => readRowsOfProject(supabase, archive, tableName, projectId);
	const [projectRows, caseRows, inspectionRows, files] = await Promise.all([
		read(ProjectTables.projects),
		read(BuildingControlTables.cases),
		read(BuildingControlTables.inspections),
		readBuildingControlFilesOf(supabase, archive, projectId)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) error(notFound, noSuchProject);
	const activeCase = activeCaseOf(caseRows.map(archivedBuildingControlCaseOf));
	const inspections = inspectionsInStageOrder(inspectionRows.map(archivedInspectionOf));
	return {
		project: archivedProjectOf(projectFields),
		activeCase,
		caseFiles: activeCase === null ? [] : caseFilesOf(files, activeCase.caseId),
		inspections: inspections.map((inspection) => ({ ...inspection, filesText: filesTextOf(inspectionFilesOf(files, inspection.inspectionId)) }))
	};
}

/** The building control page as it reads it. */
export type BuildingControlPage = Awaited<ReturnType<typeof loadBuildingControl>>;
