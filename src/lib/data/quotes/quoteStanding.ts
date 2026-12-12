import { requestStandingOf, requestStandings, type RequestStanding } from '$lib/projectDocuments/signing/signingStanding';
import type { DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';

/** Where one version of a quote stands with the customer: not sent, waiting on them, or ended one of four ways. */
export const quoteStandings = {
	draft: 'draft',
	sent: 'sent',
	accepted: 'accepted',
	declined: 'declined',
	expired: 'expired',
	withdrawn: 'withdrawn'
} as const;

export type QuoteStanding = (typeof quoteStandings)[keyof typeof quoteStandings];

export const quoteStandingWords: Record<QuoteStanding, string> = {
	draft: 'Draft',
	sent: 'Sent',
	accepted: 'Accepted',
	declined: 'Declined',
	expired: 'Expired',
	withdrawn: 'Withdrawn'
};

const standingOfRequest: Record<RequestStanding, QuoteStanding> = {
	[requestStandings.open]: quoteStandings.sent,
	[requestStandings.completed]: quoteStandings.accepted,
	[requestStandings.declined]: quoteStandings.declined,
	[requestStandings.expired]: quoteStandings.expired,
	[requestStandings.withdrawn]: quoteStandings.withdrawn
};

/** A version never sent is a draft; one sent stands where the request it was sent by stands, on the UK date given. */
export function quoteStandingOf(request: DocumentSigningRequest | null, ukToday: string): QuoteStanding {
	if (request === null) return quoteStandings.draft;
	return standingOfRequest[requestStandingOf(request, ukToday)];
}

/** Whether a version can still be sent: only one never sent. */
export function isSendable(standing: QuoteStanding): boolean {
	return standing === quoteStandings.draft;
}
