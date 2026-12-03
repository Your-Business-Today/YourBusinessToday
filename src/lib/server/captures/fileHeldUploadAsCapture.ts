import type { SupabaseClient } from '@supabase/supabase-js';
import { capturesTable } from './captureRecord';
import { heldUploadsTable, type ArrivedUpload } from '$lib/server/heldUploads/heldUploadRecord';
import type { CaptureFiling } from '$lib/data/captureRules';

/**
 * Keep a held file as a capture on the person or lead it is about. The capture takes the held
 * upload's id and storage path, so the file stays where it lies and is filed once, under the
 * staff member who added it.
 */
export async function fileHeldUploadAsCapture(
	supabase: SupabaseClient,
	upload: ArrivedUpload,
	filing: CaptureFiling
): Promise<void> {
	const { error } = await supabase.from(capturesTable).insert({
		id: upload.id,
		person_id: filing.personId,
		client_id: filing.clientId,
		page_kind: filing.pageKind,
		page_address: filing.pageAddress,
		what_it_shows: filing.whatItShows,
		filename: upload.filename,
		mime_type: upload.mimeType,
		byte_count: upload.byteCount,
		storage_path: upload.storagePath,
		supplied_by: upload.heldFor
	});
	if (error) throw error;
	await markFiled(supabase, upload.id);
}

async function markFiled(supabase: SupabaseClient, uploadId: string): Promise<void> {
	const { error } = await supabase
		.from(heldUploadsTable)
		.update({ filed_at: new Date().toISOString() })
		.eq('id', uploadId)
		.is('filed_at', null);
	if (error) throw error;
}
