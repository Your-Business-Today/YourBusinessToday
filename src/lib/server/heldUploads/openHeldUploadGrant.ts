import type { SupabaseClient } from '@supabase/supabase-js';
import { heldUploadStoragePath } from './heldUploadPath';
import { heldUploadsTable } from './heldUploadRecord';
import { signUploadUrl } from '$lib/server/projects/storageUploads';
import { uploadLinkLifetimeSeconds } from '$lib/server/projects/uploadGrantRecord';
import type { OpenedUploadGrant, UploadDescription } from '$lib/server/projects/openTaskUploadGrant';

const millisecondsPerSecond = 1000;

/** Open a one-time link for a file the chat's box will send to storage, held for the person who dropped it. */
export async function openHeldUploadGrant(
	supabase: SupabaseClient,
	heldFor: string,
	upload: UploadDescription
): Promise<OpenedUploadGrant> {
	const grantId = crypto.randomUUID();
	const storagePath = heldUploadStoragePath(heldFor, grantId, upload.filename);
	const uploadUrl = await signUploadUrl(supabase, storagePath);
	const lifetime = uploadLinkLifetimeSeconds * millisecondsPerSecond;
	const expiresAt = new Date(Date.now() + lifetime).toISOString();
	const { error } = await supabase.from(heldUploadsTable).insert({
		id: grantId,
		held_for: heldFor,
		filename: upload.filename,
		mime_type: upload.mimeType,
		storage_path: storagePath,
		expires_at: expiresAt
	});
	if (error !== null) throw error;
	return { grantId, uploadUrl, expiresAt };
}
