import type { DocumentSigner } from './documentSigning';

/** Everything the closing page of a signed copy states: what was signed, by whom, and the record of each signature. */
export type SigningCertificate = {
	documentTitle: string;
	ownerName: string;
	versionNumber: number;
	versionFingerprint: string;
	senderName: string;
	sentAt: string;
	completedAt: string;
	signers: DocumentSigner[];
};

/** How a simple electronic signature was given here, as the closing page says it once for every signer. */
export const signatureMethodWords =
	'Each person below signed with a simple electronic signature. They opened a link emailed only to the address shown, ' +
	'read the version named, agreed to sign electronically with their typed name as their signature, and confirmed they ' +
	'were authorised to sign for the party they named. The fingerprint is the SHA-256 of the version as it was kept: ' +
	'any change to that version, however small, gives a different fingerprint.';
