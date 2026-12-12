import { createHash } from 'node:crypto';
import { projectDocumentBucket } from '$lib/server/projectDocuments/projectDocumentFiles';
import { readVersionMarkdown } from '$lib/server/projectDocuments/findDocumentVersions';
import type { DocumentVersion } from '$lib/projectDocuments/documentVersion';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A version as it was kept: its file's bytes, or the text of a written version, with that text where there is one. */
export type VersionContent = { bytes: Uint8Array; markdown: string | null; mimeType: string };

/** Reads what a version holds, from storage for a file and from its row for a written version. */
export async function readVersionContent(supabase: SupabaseClient, version: DocumentVersion): Promise<VersionContent> {
	const { storagePath, mimeType } = version;
	if (storagePath === null) {
		const markdown = await readVersionMarkdown(supabase, version);
		return { bytes: new TextEncoder().encode(markdown), markdown, mimeType };
	}
	const { data, error } = await supabase.storage.from(projectDocumentBucket).download(storagePath);
	if (error !== null) throw error;
	return { bytes: new Uint8Array(await data.arrayBuffer()), markdown: null, mimeType };
}

/** The SHA-256 fingerprint of the bytes, in lower-case hex: any change to them changes it. */
export function fingerprintOf(bytes: Uint8Array): string {
	return createHash('sha256').update(bytes).digest('hex');
}
