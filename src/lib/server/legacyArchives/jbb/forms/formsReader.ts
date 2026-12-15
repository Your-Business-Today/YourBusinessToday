import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedFormSubmissionOf, newestFirst, type ArchivedFormSubmission } from '$lib/legacyArchives/jbb/forms/formSubmissions';
import { archivedFormFileOf, isLookedFor, type ArchivedFormFile } from '$lib/legacyArchives/jbb/forms/formFiles';
import { archivedFormFolderOf, type ArchivedFormFolder } from '$lib/legacyArchives/jbb/forms/formFolders';
import { readFieldsOf, readFileIdsOf } from '../progress/progressTables';
import { FormsTables } from './formsTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Every form the portal received, newest first. */
export async function readFormSubmissionsIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedFormSubmission[]> {
	const rows = await readFieldsOf(supabase, archive.id, FormsTables.submissions);
	return newestFirst(rows.map(archivedFormSubmissionOf));
}

/** The folders the portal filed forms under, A–Z. */
export async function readFormFoldersIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedFormFolder[]> {
	const rows = await readFieldsOf(supabase, archive.id, FormsTables.folders);
	return rows.map(archivedFormFolderOf).sort((one, other) => one.name.localeCompare(other.name));
}

/** The files sent with one submission, each with the archive's stored file where the archive may open it. */
export async function readFormFilesOf(supabase: SupabaseClient, archive: LegacyArchive, submissionId: string): Promise<ArchivedFormFile[]> {
	const rows = await readFieldsOf(supabase, archive.id, FormsTables.uploads);
	const files = rows.map(archivedFormFileOf).filter((file) => file.submissionId === submissionId);
	const fileIds = await readFileIdsOf(supabase, archive.id, files.filter(isLookedFor).map(({ blobRef }) => blobRef));
	return files.map((file) => ({ ...file, fileId: isLookedFor(file) ? (fileIds.get(file.blobRef) ?? null) : null }));
}
