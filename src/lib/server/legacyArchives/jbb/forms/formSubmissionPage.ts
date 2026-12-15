import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { readFormFilesOf, readFormFoldersIn, readFormSubmissionsIn } from './formsReader';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchForm = 'The export kept no form at this address.';

/** One submission with its folders and files, or a 404 when the export kept none at this address. */
export async function loadFormSubmission(supabase: SupabaseClient, archive: LegacyArchive | null, submissionId: string) {
	if (archive === null) error(notFound, noSuchForm);
	const submissions = await readFormSubmissionsIn(supabase, archive);
	const submission = submissions.find((candidate) => candidate.submissionId === submissionId);
	if (submission === undefined) error(notFound, noSuchForm);
	const [folders, files] = await Promise.all([readFormFoldersIn(supabase, archive), readFormFilesOf(supabase, archive, submissionId)]);
	return { submission, folders, files };
}
