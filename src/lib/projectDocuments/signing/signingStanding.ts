import { signingOrders } from '$lib/data/documentSigningRules';
import type { DocumentSigner, DocumentSigningRequest } from './documentSigning';

/** Where a request stands as a whole: still open, or ended one of four ways. */
export const requestStandings = {
	open: 'open',
	completed: 'completed',
	declined: 'declined',
	expired: 'expired',
	withdrawn: 'withdrawn'
} as const;

export type RequestStanding = (typeof requestStandings)[keyof typeof requestStandings];

/** Where one signer stands: done one way or the other, reading, sent and not yet opened, waiting for their turn, or their link not yet gone. */
export const signerStandings = {
	signed: 'signed',
	declined: 'declined',
	opened: 'opened',
	notAnswered: 'not_answered',
	waitingTurn: 'waiting_turn',
	notSent: 'not_sent'
} as const;

export type SignerStanding = (typeof signerStandings)[keyof typeof signerStandings];

const hasSigned = (signer: DocumentSigner) => signer.signedAt !== null;
const hasDeclined = (signer: DocumentSigner) => signer.declinedAt !== null;
const hasAnswered = (signer: DocumentSigner) => hasSigned(signer) || hasDeclined(signer);

/** Whether the last day a request's links open has passed, on the UK date given. */
export function isPastExpiry(request: DocumentSigningRequest, ukToday: string): boolean {
	return ukToday > request.expiresOn;
}

export function requestStandingOf(request: DocumentSigningRequest, ukToday: string): RequestStanding {
	const { signers } = request;
	if (request.withdrawnAt !== null) return requestStandings.withdrawn;
	if (signers.some(hasDeclined)) return requestStandings.declined;
	if (signers.every(hasSigned)) return requestStandings.completed;
	if (isPastExpiry(request, ukToday)) return requestStandings.expired;
	return requestStandings.open;
}

/** Whether it is this signer's turn: the request is open, they have not answered, and in order everyone before them has signed. */
export function isSignersTurn(request: DocumentSigningRequest, signer: DocumentSigner, ukToday: string): boolean {
	const isOpen = requestStandingOf(request, ukToday) === requestStandings.open;
	if (!isOpen || hasAnswered(signer)) return false;
	if (request.signingOrder === signingOrders.allAtOnce) return true;
	const signersBefore = request.signers.filter((other) => other.position < signer.position);
	return signersBefore.every(hasSigned);
}

/** The signers whose turn it is, so whose link should be on its way. */
export function signersAtTheirTurn(request: DocumentSigningRequest, ukToday: string): DocumentSigner[] {
	return request.signers.filter((signer) => isSignersTurn(request, signer, ukToday));
}

export function signerStandingOf(request: DocumentSigningRequest, signer: DocumentSigner, ukToday: string): SignerStanding {
	if (hasSigned(signer)) return signerStandings.signed;
	if (hasDeclined(signer)) return signerStandings.declined;
	if (signer.openedAt !== null) return signerStandings.opened;
	if (signer.invitedAt !== null) return signerStandings.notAnswered;
	if (isSignersTurn(request, signer, ukToday)) return signerStandings.notSent;
	return signerStandings.waitingTurn;
}
