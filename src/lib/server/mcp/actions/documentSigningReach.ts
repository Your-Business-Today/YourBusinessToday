import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { findSigningRequest } from '$lib/server/documentSigning/readDocumentSigning';
import { isUuid } from '$lib/data/isUuid';
import { noReachableDocument, reachableDocument } from './documentPeople';
import type { DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';
import type { McpCaller } from '../resolveMcpCaller';
import type { SigningContext } from '$lib/server/documentSigning/signingCommands';

export const noReachableSigningRequest = 'No signing request you can reach has that id. Call read_document_signing on the document for the ones it has.';

/** The caller acting on a document they reach, ready for a signing command; the refusal when they reach no document with that id. */
export async function signingContextFor(caller: McpCaller, documentId: string): Promise<SigningContext | string> {
	if (!isUuid(documentId)) return noReachableDocument;
	const found = await reachableDocument(caller, documentId);
	if (found === null) return noReachableDocument;
	const { supabase, accountId } = caller;
	const { document, reached } = found;
	const [account] = await getAccountsById(supabase, [accountId]);
	return { supabase, document, ownerName: reached.name, account };
}

/** A signing request on a document the caller reaches, with the context to act on it; the refusal when there is none. */
export async function reachSigningRequest(caller: McpCaller, requestId: string): Promise<{ context: SigningContext; request: DocumentSigningRequest } | string> {
	if (!isUuid(requestId)) return noReachableSigningRequest;
	const request = await findSigningRequest(caller.supabase, requestId);
	if (request === null) return noReachableSigningRequest;
	const context = await signingContextFor(caller, request.documentId);
	if (typeof context === 'string') return noReachableSigningRequest;
	return { context, request };
}
