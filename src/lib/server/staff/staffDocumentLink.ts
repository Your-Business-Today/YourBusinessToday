import type { SupabaseClient } from '@supabase/supabase-js';
import { staffDocumentRefusals, staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { signFetchLink } from '$lib/server/storage/signFetchLink';
import { findStaffDocumentUpload } from './readStaffDocuments';
import { findReadableStaffMember, openStaffRegister, type StaffKeeper } from './staffRegisterView';
import { staffDocumentsBucket } from './staffStorage';

/** A short-lived link to one of a person's documents, for someone who may read their record; or why not. */
export async function staffDocumentLink(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	documentId: string
): Promise<{ link: string } | { refusal: string }> {
	const view = await openStaffRegister(supabase, keeper);
	const member = findReadableStaffMember(view, staffMemberId);
	if (member === null) return { refusal: staffRecordRefusals.noSuchPerson };
	const upload = await findStaffDocumentUpload(supabase, member.id, documentId);
	const hasArrived = upload !== null && upload.recordedAt !== null;
	if (!hasArrived) return { refusal: staffDocumentRefusals.noSuchDocument };
	const file = { storagePath: upload.storagePath, filename: upload.filename };
	return { link: await signFetchLink(supabase, staffDocumentsBucket, file) };
}
