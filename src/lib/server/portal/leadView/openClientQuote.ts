import { clientQuoteWords } from '$lib/data/quotes/clientQuote';
import { mintSigningLink } from '$lib/server/documentSigning/sendSigningLink';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { findClientQuoteSent, signerAtTheirTurn } from './readClientQuote';
import type { PortalVisitor } from '$lib/portal/portalVisitor';
import type { Refusal } from '$lib/server/portal/portalFormReading';

/**
 * Opens the signed-in signer's own quote to answer: a fresh link to the signing page every signed document uses,
 * which replaces the link emailed to them. Refused for anyone the quote was not sent to, and once it is answered,
 * expired or withdrawn. Answers the address to open.
 */
export async function openClientQuote(visitor: PortalVisitor): Promise<string | Refusal> {
	const sent = await findClientQuoteSent(visitor.clientId);
	if (sent === null) return { refusal: clientQuoteWords.notYours };
	const signer = signerAtTheirTurn(sent, visitor);
	if (signer === null) return { refusal: clientQuoteWords.notYours };
	return mintSigningLink(supabaseServiceClient(), signer);
}
