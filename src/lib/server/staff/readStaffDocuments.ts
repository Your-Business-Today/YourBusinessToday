import type { SupabaseClient } from '@supabase/supabase-js';
import { parseGrantedUpload } from '$lib/server/storage/grantedUploadRecord';
import { parseStaffDocument, staffDocumentColumns } from './staffDocumentRecord';
import { staffTables } from './staffStorage';
import type { GrantedUpload } from '$lib/server/storage/recordArrivedUpload';
import type { StaffDocument } from '$lib/data/staff/staffDocument';

/** The documents whose files have arrived on a person's record, newest first. */
export async function readStaffDocuments(supabase: SupabaseClient, staffMemberId: string): Promise<StaffDocument[]> {
	const { data, error } = await supabase
		.from(staffTables.documents)
		.select(staffDocumentColumns)
		.eq('staff_member_id', staffMemberId)
		.not('recorded_at', 'is', null)
		.order('added_at', { ascending: false });
	if (error) throw error;
	return data.map(parseStaffDocument);
}

/** One document granted on a person's record, arrived or not, as its upload knows it; null when it is not theirs. */
export async function findStaffDocumentUpload(
	supabase: SupabaseClient,
	staffMemberId: string,
	documentId: string
): Promise<(GrantedUpload & { filename: string }) | null> {
	const { data, error } = await supabase
		.from(staffTables.documents)
		.select(staffDocumentColumns)
		.eq('staff_member_id', staffMemberId)
		.eq('id', documentId)
		.maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { ...parseGrantedUpload(data), filename: String(data.filename) };
}
