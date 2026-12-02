import type { SupabaseClient } from '@supabase/supabase-js';
import { heldUploadsTable, type HeldUpload } from './heldUploadRecord';
import { measureStoredFile } from '$lib/server/projects/measureStoredFile';
import { removeAttachmentFiles } from '$lib/server/projects/attachmentFiles';
import { uploadGrantStanding, uploadGrantStandings } from '$lib/server/projects/uploadGrantRecord';
import type { GrantedUploadRecording } from '$lib/server/projects/recordGrantedUpload';

/** Hold the file sent to a held upload's link, once, while the link is live, at the size that arrived. */
export async function recordHeldUpload(
	supabase: SupabaseClient,
	upload: HeldUpload
): Promise<GrantedUploadRecording> {
	const standing = uploadGrantStanding(upload, new Date());
	if (standing === uploadGrantStandings.used) return { status: 'used' };
	if (standing === uploadGrantStandings.expired) {
		await removeAttachmentFiles(supabase, [upload.storagePath]);
		return { status: 'expired' };
	}
	const byteCount = await measureStoredFile(supabase, upload.storagePath);
	if (byteCount === null) return { status: 'file_missing' };
	const isClaimed = await claimHeldUpload(supabase, upload.id, byteCount);
	if (!isClaimed) return { status: 'used' };
	return { status: 'recorded', byteCount };
}

/** One conditional update, so a held upload is recorded once and only while its link is live. */
async function claimHeldUpload(
	supabase: SupabaseClient,
	uploadId: string,
	byteCount: number
): Promise<boolean> {
	const now = new Date().toISOString();
	const { data, error } = await supabase
		.from(heldUploadsTable)
		.update({ recorded_at: now, byte_count: byteCount })
		.eq('id', uploadId)
		.is('recorded_at', null)
		.gt('expires_at', now)
		.select('id');
	if (error) throw error;
	return data.length > 0;
}
