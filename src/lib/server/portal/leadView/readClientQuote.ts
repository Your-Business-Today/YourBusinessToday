import { isSignersTurn } from '$lib/projectDocuments/signing/signingStanding';
import { isShownToClient, type ClientQuote } from '$lib/data/quotes/clientQuote';
import { quoteSendingShownOf, type QuoteSending } from '$lib/data/quotes/quoteSending';
import { ukToday } from '$lib/server/documentSigning/signingCommands';
import { readLeadQuote } from '$lib/server/leadQuotes/readLeadQuote';
import { findQuoteSending } from '$lib/server/leadQuotes/sending/quoteSendingRecords';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { DocumentSigner } from '$lib/projectDocuments/signing/documentSigning';
import type { PortalVisitor } from '$lib/portal/portalVisitor';

/** The client's latest quote and how it was sent, or null when none was sent. */
export type ClientQuoteSent = { title: string; version: number; sending: QuoteSending };

/**
 * The latest version of the client's quote, once it has been sent. Quotes are the selling organisation's, so this
 * reads with the service key: only call it once the caller has been let in to this client.
 */
export async function findClientQuoteSent(clientId: string): Promise<ClientQuoteSent | null> {
	const service = supabaseServiceClient();
	const quote = await readLeadQuote(service, clientId);
	if (quote === null) return null;
	const sending = await findQuoteSending(service, quote.id);
	if (sending === null) return null;
	const { title, version } = quote;
	return { title, version, sending };
}

/** The visitor as the signer the quote now waits on, or null when it was sent to someone else or no longer waits on them. */
export function signerAtTheirTurn({ sending }: ClientQuoteSent, visitor: PortalVisitor): DocumentSigner | null {
	const { request } = sending;
	const visitorEmail = visitor.emailAddress.trim().toLowerCase();
	const signer = request.signers.find((candidate) => candidate.email.trim().toLowerCase() === visitorEmail);
	if (signer === undefined) return null;
	const isTheirTurn = isSignersTurn(request, signer, ukToday());
	if (!isTheirTurn) return null;
	return signer;
}

/** The client's quote as their login shows it, or null while there is none to show. */
export async function readClientQuote(visitor: PortalVisitor): Promise<ClientQuote | null> {
	const sent = await findClientQuoteSent(visitor.clientId);
	if (sent === null) return null;
	const shown = quoteSendingShownOf(sent.sending, ukToday());
	if (!isShownToClient(shown)) return null;
	const { standing, sentAt, expiresOn, answeredAt } = shown;
	const { title, version } = sent;
	return { title, version, standing, sentAt, expiresOn, answeredAt, isForThisSigner: signerAtTheirTurn(sent, visitor) !== null };
}
