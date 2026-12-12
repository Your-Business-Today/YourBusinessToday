import type { SupabaseClient } from '@supabase/supabase-js';
import { staffDocumentRefusals, staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { recordArrivedUpload, uploadRecordings } from '$lib/server/storage/recordArrivedUpload';
import { findStaffDocumentUpload } from './readStaffDocuments';
import { openStaffRegister, type StaffKeeper } from './staffRegisterView';
import { staffDocumentsBucket, staffTables } from './staffStorage';

const recordingRefusals: Record<string, string> = {
	[uploadRecordings.notArrived]: 'The file has not arrived yet. Send it to the upload link first, then record it.',
	[uploadRecordings.lapsed]: 'The upload link lapsed before the file arrived. Ask for a new one.',
	[uploadRecordings.alreadyRecorded]: 'That document is already kept on the record.'
};

const home = { bucket: staffDocumentsBucket, table: staffTables.documents };

/** A director records a document whose file has arrived, so it shows on the person's record; null once kept, else why not. */
export async function recordStaffDocument(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	documentId: string
): Promise<string | null> {
	const view = await openStaffRegister(supabase, keeper);
	if (!view.isDirector) return staffRecordRefusals.notADirector;
	const upload = await findStaffDocumentUpload(supabase, staffMemberId, documentId);
	const isOnThisRegister = view.register.some((member) => member.id === staffMemberId);
	if (upload === null || !isOnThisRegister) return staffDocumentRefusals.noSuchDocument;
	const recording = await recordArrivedUpload(supabase, home, upload);
	return recordingRefusals[recording.status] ?? null;
}
