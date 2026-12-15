import type { SupabaseClient } from '@supabase/supabase-js';
import { rightToWorkCheckOf, type ArchivedRightToWorkCheck } from '$lib/legacyArchives/jbb/forms/archivedRightToWorkCheck';
import { archivedTrainingRecordOf, byExpiry, type ArchivedTrainingRecord } from '$lib/legacyArchives/jbb/forms/archivedTrainingRecord';
import { archivedWorkstationActionOf, inQueueOrder, type ArchivedWorkstationAction } from '$lib/legacyArchives/jbb/forms/archivedWorkstationAction';
import { readFieldsOf, readFileIdsOf } from '../progress/progressTables';
import { FormRegistersTables } from './formsRegistersTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The files sent with the forms, as the export kept them. */
async function readUploadsIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<Record<string, string>[]> {
	return readFieldsOf(supabase, archive.id, FormRegistersTables.uploads);
}

/** Each upload's file name by its id, the way the registers name the files sent with a form. */
const fileNamesOf = (uploads: Record<string, string>[]): Record<string, string> =>
	Object.fromEntries(uploads.map((upload) => [upload.FormUploadId ?? '', upload.FileName ?? '']));

/** The right to work register with the name of each check's evidence; the evidence itself is never opened from here. */
export async function readRightToWorkIn(supabase: SupabaseClient, archive: LegacyArchive) {
	const [rows, uploads] = await Promise.all([readFieldsOf(supabase, archive.id, FormRegistersTables.rightToWorkChecks), readUploadsIn(supabase, archive)]);
	const checks: ArchivedRightToWorkCheck[] = rows.map(rightToWorkCheckOf).sort((one, other) => one.personName.localeCompare(other.personName));
	return { checks, evidenceFileNames: fileNamesOf(uploads) };
}

/** The training register, soonest expiry first, each certificate opening its stored copy where the export kept it. */
export async function readTrainingRegisterIn(supabase: SupabaseClient, archive: LegacyArchive) {
	const [rows, uploads] = await Promise.all([readFieldsOf(supabase, archive.id, FormRegistersTables.trainingRecords), readUploadsIn(supabase, archive)]);
	const records: ArchivedTrainingRecord[] = rows.map(archivedTrainingRecordOf).sort(byExpiry);
	const certificateIds = new Set(records.map(({ certificateUploadId }) => certificateUploadId));
	const certificates = uploads.filter((upload) => certificateIds.has(upload.FormUploadId ?? ''));
	const fileIds = await readFileIdsOf(supabase, archive.id, certificates.map((upload) => upload.BlobRef ?? ''));
	const certificateFileIds = Object.fromEntries(
		certificates.map((upload) => [upload.FormUploadId ?? '', fileIds.get(upload.BlobRef ?? '') ?? ''] as const).filter(([, fileId]) => fileId !== '')
	);
	return { records, certificateFileIds };
}

/** Every NO from every workstation assessment, open first and newest first. */
export async function readWorkstationActionsIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedWorkstationAction[]> {
	const rows = await readFieldsOf(supabase, archive.id, FormRegistersTables.workstationActions);
	return rows.map(archivedWorkstationActionOf).sort(inQueueOrder);
}
