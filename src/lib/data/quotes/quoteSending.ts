import type { DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';
import { quoteStandingOf, type QuoteStanding } from './quoteStanding';

/** A version of a quote as it was sent: the document its PDF was kept as, and the request the customer signs it by. */
export type QuoteSending = { leadQuoteId: string; documentId: string; request: DocumentSigningRequest };

/** What a person reads of a version sent: where it stands, who it went to, when, and why it was declined. */
export type QuoteSendingShown = {
	standing: QuoteStanding;
	documentId: string | null;
	sentTo: string | null;
	sentAt: string | null;
	expiresOn: string | null;
	answeredAt: string | null;
	declineReason: string | null;
};

/** Where a version stands and how it went, from its sending or from none. */
export function quoteSendingShownOf(sending: QuoteSending | null, ukToday: string): QuoteSendingShown {
	const standing = quoteStandingOf(sending === null ? null : sending.request, ukToday);
	if (sending === null) return { standing, documentId: null, sentTo: null, sentAt: null, expiresOn: null, answeredAt: null, declineReason: null };
	const { documentId, request } = sending;
	const { signers, sentAt, expiresOn } = request;
	const [signer] = signers;
	const sentTo = signer === undefined ? null : `${signer.name} <${signer.email}>`;
	const answeredAt = signer === undefined ? null : (signer.signedAt ?? signer.declinedAt);
	const declineReason = signer === undefined ? null : signer.declineReason;
	return { standing, documentId, sentTo, sentAt, expiresOn, answeredAt, declineReason };
}
