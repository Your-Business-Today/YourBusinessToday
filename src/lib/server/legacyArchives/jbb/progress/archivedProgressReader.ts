import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedProgressPhotoOf, inStripOrder } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';
import { archivedProgressUpdateOf, newestFirst, type ArchivedProgressUpdate } from '$lib/legacyArchives/jbb/progress/archivedProgressUpdate';
import { archivedProgressReportOf, reportsNewestFirst } from '$lib/legacyArchives/jbb/progress/archivedProgressReport';
import { ProjectTables, readRowsOfProject } from '../projects/archivedProjectsReader';
import { ProgressTables, readFieldsOf, readFileIdsOf } from './progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** A project's progress page: the project, its progress reports and its updates newest first; none when no such project was kept. */
export async function readProgressOfProject(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const [projectRows, reportRows, selectionRows, updateRows] = await Promise.all([
		readRowsOfProject(supabase, archive, ProjectTables.projects, projectId),
		readRowsOfProject(supabase, archive, ProgressTables.reports, projectId),
		readFieldsOf(supabase, archive.id, ProgressTables.reportSelections),
		readRowsOfProject(supabase, archive, ProgressTables.updates, projectId)
	]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) return null;
	const selectionCount = (reportId: string) => selectionRows.filter((fields) => fields.ProgressReportId === reportId).length;
	const reports = reportRows.map((fields) => archivedProgressReportOf(fields, selectionCount(fields.ProgressReportId ?? '')));
	const updates = await withPhotosAndNames(supabase, archive, updateRows.map(archivedProgressUpdateOf));
	return { project: archivedProjectOf(projectFields), reports: reportsNewestFirst(reports), updates: newestFirst(updates) };
}

/** Updates with their photographs, each with its kept file, and the names of the workers named on site. */
export async function withPhotosAndNames(supabase: SupabaseClient, archive: LegacyArchive, updates: ArchivedProgressUpdate[]) {
	const [photoRows, onSiteRows, workerRows] = await Promise.all(
		[ProgressTables.photos, ProgressTables.onSite, ProgressTables.workers].map((table) => readFieldsOf(supabase, archive.id, table))
	);
	const updateIds = new Set(updates.map((update) => update.progressUpdateId));
	const photos = photoRows.filter((fields) => updateIds.has(fields.ProgressUpdateId ?? '')).map(archivedProgressPhotoOf);
	const fileIds = await readFileIdsOf(supabase, archive.id, photos.map((photo) => photo.blobRef));
	const keptPhotos = photos.map((photo) => ({ ...photo, fileId: fileIds.get(photo.blobRef) ?? null }));
	const workerNames = new Map(workerRows.map((fields) => [fields.WorkerId ?? '', fields.Name ?? '']));
	return updates.map((update) => {
		const photosOfUpdate = inStripOrder(keptPhotos.filter((photo) => photo.progressUpdateId === update.progressUpdateId));
		const onSiteLine = namesOnSite(onSiteRows, workerNames, update.progressUpdateId);
		return { ...update, photos: photosOfUpdate, photoCount: photosOfUpdate.length, onSiteLine };
	});
}

function namesOnSite(onSiteRows: Record<string, string>[], workerNames: Map<string, string>, updateId: string): string {
	const named = onSiteRows.filter((fields) => fields.ProgressUpdateId === updateId);
	const names = named.map((fields) => workerNames.get(fields.WorkerId ?? '') ?? '').filter((name) => name !== '');
	return names.join(', ');
}
