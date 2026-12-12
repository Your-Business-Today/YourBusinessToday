import { extractPdfText } from '$lib/server/documents/extractPdfText';
import { extractWordDocumentText } from '$lib/server/documents/extractWordDocumentText';
import { projectDocumentBucket } from '$lib/server/projectDocuments/projectDocumentFiles';
import { readVersionMarkdown } from '$lib/server/projectDocuments/findDocumentVersions';
import type { DocumentVersion } from '$lib/projectDocuments/documentVersion';
import type { SupabaseClient } from '@supabase/supabase-js';

type TextExtractor = (fileBytes: Uint8Array) => Promise<string>;

const extractorsByType: Record<string, TextExtractor> = {
	'application/pdf': extractPdfText,
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document': extractWordDocumentText
};

async function downloadVersion(supabase: SupabaseClient, storagePath: string): Promise<Uint8Array> {
	const { data, error } = await supabase.storage.from(projectDocumentBucket).download(storagePath);
	if (error !== null) throw error;
	return new Uint8Array(await data.arrayBuffer());
}

/** A version's words, to be reviewed: written ones as they are, a Word document or a PDF read out as text; null for any other file. */
export async function readVersionAsText(supabase: SupabaseClient, version: DocumentVersion): Promise<string | null> {
	const { storagePath, mimeType } = version;
	if (storagePath === null) return readVersionMarkdown(supabase, version);
	const extract = extractorsByType[mimeType];
	if (extract === undefined) return null;
	return extract(await downloadVersion(supabase, storagePath));
}
