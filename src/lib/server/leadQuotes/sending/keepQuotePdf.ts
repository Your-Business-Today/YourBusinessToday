import type { SupabaseClient } from '@supabase/supabase-js';
import { documentOwnerKinds, ownerColumnOf, type DocumentOwner } from '$lib/projectDocuments/documentOwner';
import type { DocumentDetails, KeptDocument } from '$lib/projectDocuments/projectDocument';
import { validateDocumentDetails } from '$lib/projectDocuments/validateDocumentDetails';
import { documentFilePath, documentTable, filenameWordsOf, projectDocumentBucket } from '$lib/server/projectDocuments/projectDocumentFiles';
import { findKeptDocumentById } from '$lib/server/projectDocuments/findProjectDocuments';

/** The section of an organisation's documents every quote it sends is kept in. */
export const quotesSection = 'Quotes';

const pdfType = 'application/pdf';
const pdfExtension = '.pdf';

/** A version's PDF as it is kept: whose documents, for which company, which version, who sends it and its bytes. */
export type QuotePdfKept = { organisationId: string; companyName: string; version: number; sentBy: string; bytes: Uint8Array };

function detailsOf({ companyName, version }: QuotePdfKept): DocumentDetails {
	const summary = `Version ${version} of the quote for ${companyName}, as it was sent to be accepted.`;
	const given = { title: `Quote v${version} for ${companyName}`, summary, section: quotesSection, position: 0, status: 'approved', flow: 'output' };
	const details = validateDocumentDetails(given);
	if (typeof details !== 'string') return details;
	return validateDocumentDetails({ ...given, title: `Quote v${version}` }) as DocumentDetails;
}

type PlacedPdf = { id: string; filename: string; storagePath: string };

function placeOf(owner: DocumentOwner, details: DocumentDetails): PlacedPdf {
	const id = crypto.randomUUID();
	const filename = `${filenameWordsOf(details.title)}${pdfExtension}`;
	return { id, filename, storagePath: documentFilePath(owner, id, filename) };
}

async function insertDocumentRow(supabase: SupabaseClient, owner: DocumentOwner, kept: QuotePdfKept, details: DocumentDetails, placed: PlacedPdf) {
	const { id, filename, storagePath } = placed;
	const { bytes, sentBy } = kept;
	const row = { id, [ownerColumnOf(owner)]: owner.id, added_by: sentBy, ...details, filename, mime_type: pdfType, storage_path: storagePath };
	const recorded = { ...row, byte_count: bytes.byteLength, recorded_at: new Date().toISOString() };
	const { error } = await supabase.from(documentTable).insert(recorded);
	if (error !== null) throw error;
}

/** Keeps a version's PDF on the organisation's documents, in its Quotes section, so it can be sent to be signed like any document. */
export async function keepQuotePdf(supabase: SupabaseClient, kept: QuotePdfKept): Promise<KeptDocument> {
	const owner = { kind: documentOwnerKinds.organisation, id: kept.organisationId };
	const details = detailsOf(kept);
	const placed = placeOf(owner, details);
	const { error } = await supabase.storage.from(projectDocumentBucket).upload(placed.storagePath, kept.bytes, { contentType: pdfType });
	if (error !== null) throw error;
	await insertDocumentRow(supabase, owner, kept, details, placed);
	return (await findKeptDocumentById(supabase, placed.id)) as KeptDocument;
}
