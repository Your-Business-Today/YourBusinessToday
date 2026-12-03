import type { SupabaseClient } from '@supabase/supabase-js';
import { legacyArchiveBucket, sendingListPath } from './legacyArchiveBucket';
import { sendingListLifetimeSeconds } from '$lib/legacyArchives/legacyArchiveLimits';
import { signUploadLink } from '$lib/server/storage/signUploadLink';
import type { ArchivePiece } from './legacyArchiveStore';
import type { LegacyArchive } from './legacyArchiveRecord';

const jsonType = 'application/json';

/**
 * Signs an upload link for each piece and keeps them as one list in the archive's folder, so the person's script
 * fetches every link from one address and the links never pass through a conversation one by one.
 */
export async function publishSendingListOf(supabase: SupabaseClient, archive: LegacyArchive, pieces: ArchivePiece[]): Promise<string> {
	const sending = await Promise.all(pieces.map((piece) => withUploadLink(supabase, piece)));
	const listPath = sendingListPath(archive, crypto.randomUUID());
	const storage = supabase.storage.from(legacyArchiveBucket);
	const body = JSON.stringify({ archiveId: archive.id, pieces: sending });
	const { error } = await storage.upload(listPath, body, { contentType: jsonType });
	if (error !== null) throw error;
	const { data, error: signingError } = await storage.createSignedUrl(listPath, sendingListLifetimeSeconds);
	if (signingError !== null) throw signingError;
	return data.signedUrl;
}

async function withUploadLink(supabase: SupabaseClient, piece: ArchivePiece) {
	const uploadUrl = await signUploadLink(supabase, legacyArchiveBucket, piece.storagePath);
	return { exportPath: piece.exportPath, byteCount: piece.byteCount, sha256: piece.sha256, uploadUrl };
}
