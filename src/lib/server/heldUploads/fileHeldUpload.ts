import type { SupabaseClient } from '@supabase/supabase-js';
import { heldUploadsTable, type ArrivedUpload } from './heldUploadRecord';
import { saveAttachmentRecord } from '$lib/server/projects/saveAttachmentRecord';

/**
 * Put a held file on a task: the attachment takes the held upload's id and storage path, so the
 * file stays where it lies and nothing is copied, and the id it shares means it is filed once.
 */
export async function fileHeldUpload(
	supabase: SupabaseClient,
	upload: ArrivedUpload,
	taskId: string
): Promise<void> {
	const { filename, mimeType, byteCount } = upload;
	await saveAttachmentRecord(supabase, {
		attachmentId: upload.id,
		taskId,
		uploadedBy: upload.heldFor,
		storagePath: upload.storagePath,
		upload: { filename, mimeType, byteCount }
	});
	const { error } = await supabase
		.from(heldUploadsTable)
		.update({ filed_at: new Date().toISOString() })
		.eq('id', upload.id);
	if (error) throw error;
}
