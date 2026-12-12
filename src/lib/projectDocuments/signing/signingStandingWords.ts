import type { RequestStanding, SignerStanding } from './signingStanding';

/** How a request's standing is said, on the page and through the connector alike. */
export const requestStandingWords: Record<RequestStanding, string> = {
	open: 'Out for signature',
	completed: 'Signed by everyone',
	declined: 'Declined',
	expired: 'Expired',
	withdrawn: 'Withdrawn'
};

/** How a signer's standing is said, on the page and through the connector alike. */
export const signerStandingWords: Record<SignerStanding, string> = {
	signed: 'Signed',
	declined: 'Declined',
	opened: 'Opened, not signed',
	not_answered: 'Not answered',
	waiting_turn: 'Waiting for their turn',
	not_sent: 'Link not sent yet'
};
