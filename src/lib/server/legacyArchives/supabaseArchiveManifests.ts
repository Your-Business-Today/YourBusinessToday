import type { SupabaseClient } from '@supabase/supabase-js';
import { legacyArchiveBucket, manifestFolder, manifestPath } from './legacyArchiveBucket';
import { signUploadLink } from '$lib/server/storage/signUploadLink';
import type { LegacyArchive } from './legacyArchiveRecord';

const newestFirst = { column: 'created_at', order: 'desc' } as const;

/** A fresh link for one manifest of the archive: each attempt has a path of its own, so a refused manifest is replaced by sending another. */
export async function signManifestUploadFor(supabase: SupabaseClient, archive: LegacyArchive): Promise<string> {
	return signUploadLink(supabase, legacyArchiveBucket, manifestPath(archive, crypto.randomUUID()));
}

/** The newest manifest sent for the archive, as JSON; null when none has arrived, or what arrived is not JSON at all. */
export async function readLatestManifestOf(supabase: SupabaseClient, archive: LegacyArchive): Promise<unknown | null> {
	const folder = manifestFolder(archive);
	const storage = supabase.storage.from(legacyArchiveBucket);
	const { data: listed, error } = await storage.list(folder, { limit: 1, sortBy: newestFirst });
	if (error !== null) throw error;
	const newest = listed[0];
	if (newest === undefined) return null;
	const { data: file, error: downloadError } = await storage.download(`${folder}/${newest.name}`);
	if (downloadError !== null) throw downloadError;
	return parsedOrNull(await file.text());
}

function parsedOrNull(text: string): unknown | null {
	try {
		return JSON.parse(text);
	} catch {
		return null;
	}
}
