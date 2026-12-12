import { documentVersionTable, filenameWordsOf, projectDocumentBucket, versionFilePath } from '$lib/server/projectDocuments/projectDocumentFiles';
import { nextVersionNumber } from '$lib/server/projectDocuments/findDocumentVersions';
import type { KeptDocument } from '$lib/projectDocuments/projectDocument';
import type { SupabaseClient } from '@supabase/supabase-js';

const pdfType = 'application/pdf';
const pdfExtension = '.pdf';

/** The name a signed copy downloads under: the document's title, the version signed and that it is signed. */
export function signedVersionFilename(title: string, versionNumber: number): string {
	return `${filenameWordsOf(`${title} version ${versionNumber} signed`)}${pdfExtension}`;
}

/** What a signed copy is kept as: whose document, the version signed, who sent it to be signed, and its bytes. */
export type SignedVersion = { document: KeptDocument; signedVersionNumber: number; sentBy: string | null; bytes: Uint8Array };

/**
 * Puts the signed copy's file beside the document's other versions and keeps it as the document's next version, which
 * the database makes what the document holds (migration 0282). Gives the new version's number.
 */
export async function keepSignedVersion(supabase: SupabaseClient, signed: SignedVersion): Promise<number> {
	const { document, signedVersionNumber, sentBy, bytes } = signed;
	const versionNumber = await nextVersionNumber(supabase, document.id);
	const filename = signedVersionFilename(document.title, signedVersionNumber);
	const storagePath = versionFilePath(document.owner, document.id, versionNumber, filename);
	const { error: storageError } = await supabase.storage.from(projectDocumentBucket).upload(storagePath, bytes, { contentType: pdfType });
	if (storageError !== null) throw storageError;
	const row = {
		document_id: document.id,
		version_number: versionNumber,
		filename,
		mime_type: pdfType,
		storage_path: storagePath,
		byte_count: bytes.byteLength,
		added_by: sentBy,
		recorded_at: new Date().toISOString()
	};
	const { error } = await supabase.from(documentVersionTable).insert(row);
	if (error !== null) throw error;
	return versionNumber;
}
