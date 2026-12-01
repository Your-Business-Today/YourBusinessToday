import type { SupabaseClient } from '@supabase/supabase-js';
import { attachmentsBucket } from '$lib/server/projects/attachmentStorage';
import { heldUploadStoragePath } from './heldUploadPath';
import { heldUploadsTable } from './heldUploadRecord';
import type { AttachmentFile } from '$lib/server/projects/storeTaskAttachment';

/** Hold a small file whose bytes came through the connector, for a host that will not let the box reach storage. */
export async function storeHeldUpload(
	supabase: SupabaseClient,
	heldFor: string,
	file: AttachmentFile
): Promise<string> {
	const uploadId = crypto.randomUUID();
	const storagePath = heldUploadStoragePath(heldFor, uploadId, file.filename);
	const { error: storageError } = await supabase.storage
		.from(attachmentsBucket)
		.upload(storagePath, file.bytes, { contentType: file.mimeType });
	if (storageError !== null) throw storageError;
	const now = new Date().toISOString();
	const { error } = await supabase.from(heldUploadsTable).insert({
		id: uploadId,
		held_for: heldFor,
		filename: file.filename,
		mime_type: file.mimeType,
		byte_count: file.byteCount,
		storage_path: storagePath,
		expires_at: now,
		recorded_at: now
	});
	if (error !== null) throw error;
	return uploadId;
}
