import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedSitePhotoOf, newestDroppedFirst, type ArchivedSitePhoto, type FiledUpdate } from '$lib/legacyArchives/jbb/progress/archivedSitePhoto';
import { ProjectTables } from '../projects/archivedProjectsReader';
import { ProgressTables, readFieldsOf, readFileIdsOf } from './progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Every photograph the site photo pool kept, newest dropped first, each with its kept file and the day it was filed onto. */
export async function readSitePhotos(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedSitePhoto[]> {
	const [photoRows, updateRows, projectRows] = await Promise.all(
		[ProgressTables.sitePhotos, ProgressTables.updates, ProjectTables.projects].map((table) => readFieldsOf(supabase, archive.id, table))
	);
	const references = new Map(projectRows.map(referenceOf));
	const filedUpdates = new Map(updateRows.map((fields) => [fields.ProgressUpdateId ?? '', filedUpdateOf(fields, references)]));
	const photos = photoRows.map((fields) => archivedSitePhotoOf(fields, filedUpdates.get(fields.FiledToProgressUpdateId ?? '') ?? null));
	const fileIds = await readFileIdsOf(supabase, archive.id, photos.map((photo) => photo.blobRef));
	return newestDroppedFirst(photos.map((photo) => ({ ...photo, fileId: fileIds.get(photo.blobRef) ?? null })));
}

function filedUpdateOf(fields: Record<string, string>, references: Map<string, string>): FiledUpdate {
	const workDate = fields.WorkDate === '' || fields.WorkDate === undefined ? (fields.CreatedAt ?? '') : fields.WorkDate;
	return { projectReference: references.get(fields.ProjectId ?? '') ?? '', workDate };
}

function referenceOf(fields: Record<string, string>): [string, string] {
	const project = archivedProjectOf(fields);
	return [project.projectId, project.reference];
}
