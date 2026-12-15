import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { inspectionFilesOf } from '$lib/legacyArchives/jbb/buildingControl/buildingControlFiles';
import { archivedInspectionOf, buildingControlHrefOf } from '$lib/legacyArchives/jbb/buildingControl/buildingControlInspections';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { BuildingControlTables } from './buildingControlTables';
import { readBuildingControlFilesOf } from './buildingControlFilesReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchInspection = 'The export kept no inspection stage at this address.';

/** One inspection stage with its outcome, its photographs and its documents. */
export async function loadInspection(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, inspectionId: string) {
	if (archive === null) error(notFound, noSuchInspection);
	const [projectRows, inspectionRows, files] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, BuildingControlTables.inspections, projectId),
		readBuildingControlFilesOf(supabase, archive, projectId)
	]);
	const [projectFields] = projectRows;
	const inspectionFields = inspectionRows.find((fields) => fields.BuildingControlInspectionId === inspectionId);
	if (projectFields === undefined || inspectionFields === undefined) error(notFound, noSuchInspection);
	const stageFiles = inspectionFilesOf(files, inspectionId);
	return {
		project: archivedProjectOf(projectFields),
		buildingControlHref: buildingControlHrefOf(projectId),
		inspection: archivedInspectionOf(inspectionFields),
		photos: stageFiles.filter(({ isPhoto }) => isPhoto),
		documents: stageFiles.filter(({ isPhoto }) => !isPhoto)
	};
}

/** An inspection stage's page as it reads it. */
export type InspectionPage = Awaited<ReturnType<typeof loadInspection>>;
