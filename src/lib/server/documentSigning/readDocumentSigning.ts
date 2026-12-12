import { parseSigningRequest, signingRequestColumns, signingRequestTable } from './signingRecords';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Every time the document has been sent to be signed, the newest first, each with its signers in order. */
export async function readSigningRequestsOn(supabase: SupabaseClient, documentId: string): Promise<DocumentSigningRequest[]> {
	const { data, error } = await supabase
		.from(signingRequestTable)
		.select(signingRequestColumns)
		.eq('document_id', documentId)
		.order('sent_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data ?? []).map(parseSigningRequest);
}

/** One request to sign, by its id, as the caller reaches it; null when they reach none with that id. */
export async function findSigningRequest(supabase: SupabaseClient, requestId: string): Promise<DocumentSigningRequest | null> {
	const { data, error } = await supabase.from(signingRequestTable).select(signingRequestColumns).eq('id', requestId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return parseSigningRequest(data);
}
