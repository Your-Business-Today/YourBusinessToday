import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedBuildingControlFileOf, filesInAddedOrder, type ArchivedBuildingControlFile } from '$lib/legacyArchives/jbb/buildingControl/buildingControlFiles';
import { readFileIdsOf } from '../progress/progressTables';
import { readRowsOfProject } from '../projects/archivedProjectsReader';
import { BuildingControlTables } from './buildingControlTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Every file on a project's building control, in the order added, each with where its kept copy opens. */
export async function readBuildingControlFilesOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string): Promise<ArchivedBuildingControlFile[]> {
	const fileRows = await readRowsOfProject(supabase, archive, BuildingControlTables.files, projectId);
	const blobRefs = fileRows.map((fields) => fields.BlobRef ?? '').filter((blobRef) => blobRef !== '');
	const fileIds = await readFileIdsOf(supabase, archive.id, blobRefs);
	return filesInAddedOrder(fileRows.map((fields) => archivedBuildingControlFileOf(fields, fileIds)));
}
