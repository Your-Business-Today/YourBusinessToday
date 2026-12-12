import type { SupabaseClient } from '@supabase/supabase-js';
import { heldUploadsTable, type HeldUpload } from './heldUploadRecord';
import { removeAttachmentFiles } from '$lib/server/projects/attachmentFiles';

/**
 * Lets go of a held upload that was never filed: its row first, and only while it is unfiled,
 * then its file. A file that has become a task's attachment shares its storage, so it is never touched.
 * @returns whether the held upload was let go
 */
export async function deleteHeldUpload(supabase: SupabaseClient, upload: HeldUpload): Promise<boolean> {
	const { data, error } = await supabase
		.from(heldUploadsTable)
		.delete()
		.eq('id', upload.id)
		.is('filed_at', null)
		.select('id');
	if (error) throw error;
	const wasLetGo = data.length > 0;
	if (wasLetGo) await removeAttachmentFiles(supabase, [upload.storagePath]);
	return wasLetGo;
}
