import type { DocumentSigner, DocumentSigningRequest } from '$lib/projectDocuments/signing/documentSigning';

const sentAt = '2026-12-01T09:00:00Z';

/** The one person a quote is sent to, not yet answered; spread a change over it for any other answer. */
export const quoteSigner: DocumentSigner = {
	id: 'signer',
	requestId: 'request',
	position: 1,
	name: 'Jane Doe',
	email: 'jane@elmrow.example',
	invitedAt: sentAt,
	lastRemindedAt: null,
	reminderCount: 0,
	openedAt: null,
	signedAt: null,
	declinedAt: null,
	declineReason: null,
	evidence: null
};

/** A quote's request to sign, open until the end of the year, with the signer given. */
export function quoteRequestWith(signer: Partial<DocumentSigner> = {}, request: Partial<DocumentSigningRequest> = {}): DocumentSigningRequest {
	return {
		id: 'request',
		documentId: 'document',
		versionNumber: 1,
		signingOrder: 'all_at_once',
		message: null,
		expiresOn: '2026-12-31',
		sentBy: 'sam',
		sentAt,
		withdrawnAt: null,
		completedAt: null,
		signedVersionNumber: null,
		signers: [{ ...quoteSigner, ...signer }],
		...request
	};
}
