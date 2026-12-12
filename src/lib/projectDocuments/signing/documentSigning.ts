import type { SigningOrder } from '$lib/data/documentSigningRules';

/** One person asked to sign: their place in the order, who they are, and how far they have got. */
export type DocumentSigner = {
	id: string;
	requestId: string;
	position: number;
	name: string;
	email: string;
	invitedAt: string | null;
	lastRemindedAt: string | null;
	reminderCount: number;
	openedAt: string | null;
	signedAt: string | null;
	declinedAt: string | null;
	declineReason: string | null;
	evidence: SignatureEvidence | null;
};

/** What a signer gave as they signed, and the record of where from: what the closing page of the signed copy prints. */
export type SignatureEvidence = {
	signedName: string;
	signedPosition: string;
	signingFor: string;
	agreedToSignElectronicallyAt: string;
	answeredFromAddress: string;
	answeredInBrowser: string;
	signedFingerprint: string;
};

/** One sending of one version of a document to be signed, with everyone asked to sign it. */
export type DocumentSigningRequest = {
	id: string;
	documentId: string;
	versionNumber: number;
	signingOrder: SigningOrder;
	message: string | null;
	expiresOn: string;
	sentBy: string | null;
	sentAt: string;
	withdrawnAt: string | null;
	completedAt: string | null;
	signedVersionNumber: number | null;
	signers: DocumentSigner[];
};

/** A signer as the sender names them before the request is sent. */
export type SignerNamed = { name: string; email: string };

/** What the sender asks: which document, who signs, in what order, until when and with what note. */
export type SigningAsked = {
	documentId: string;
	signers: SignerNamed[];
	signingOrder: SigningOrder;
	expiresOn: string;
	message: string | null;
};
