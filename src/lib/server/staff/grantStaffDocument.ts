import type { SupabaseClient } from '@supabase/supabase-js';
import { validateStaffDocument } from '$lib/data/staff/validateStaffDocument';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { safeStorageFilename } from '$lib/server/storage/safeStorageFilename';
import { signUploadLink } from '$lib/server/storage/signUploadLink';
import { findReadableStaffMember, openStaffRegister, type StaffKeeper } from './staffRegisterView';
import { staffDocumentsBucket, staffTables } from './staffStorage';
import type { StaffDocumentGiven } from '$lib/data/staff/staffDocument';

/** The link a document's file is sent to, and the id it is recorded under once it arrives; or why not. */
export type StaffDocumentGrant = { documentId: string; uploadUrl: string } | { refusal: string };

type AwaitedFile = { documentId: string; staffMemberId: string; storagePath: string };

const uploadLinkLifetimeMilliseconds = 2 * 60 * 60 * 1000;

/** A director describes a document for a person's record, and is given the one link its file is sent to. */
export async function grantStaffDocument(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	input: Record<string, unknown>
): Promise<StaffDocumentGrant> {
	const view = await openStaffRegister(supabase, keeper);
	if (!view.isDirector) return { refusal: staffRecordRefusals.notADirector };
	const member = findReadableStaffMember(view, staffMemberId);
	if (member === null) return { refusal: staffRecordRefusals.noSuchPerson };
	const given = validateStaffDocument(input);
	if (typeof given === 'string') return { refusal: given };
	const documentId = crypto.randomUUID();
	const storagePath = `${keeper.organisationId}/${member.id}/${documentId}/${safeStorageFilename(given.filename)}`;
	await keepDocumentAwaitingFile(supabase, keeper, given, { documentId, staffMemberId: member.id, storagePath });
	return { documentId, uploadUrl: await signUploadLink(supabase, staffDocumentsBucket, storagePath) };
}

async function keepDocumentAwaitingFile(supabase: SupabaseClient, keeper: StaffKeeper, given: StaffDocumentGiven, file: AwaitedFile) {
	const expiresAt = new Date(Date.now() + uploadLinkLifetimeMilliseconds).toISOString();
	const { error } = await supabase.from(staffTables.documents).insert({
		id: file.documentId,
		staff_member_id: file.staffMemberId,
		kind: given.kind,
		title: given.title,
		filename: given.filename,
		mime_type: given.mimeType,
		storage_path: file.storagePath,
		expires_at: expiresAt,
		added_by: keeper.accountId
	});
	if (error) throw error;
}
