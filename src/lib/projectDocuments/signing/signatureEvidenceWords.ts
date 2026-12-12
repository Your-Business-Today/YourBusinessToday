import type { DocumentSigner, DocumentSigningRequest } from './documentSigning';

/** How a signer signed, in one line: the name they signed with, their position, who for and from which address; null before they sign. */
export function signatureEvidenceWords({ evidence }: DocumentSigner): string | null {
	if (evidence === null) return null;
	const { signedName, signedPosition, signingFor, answeredFromAddress } = evidence;
	return `Signed as ${signedName}, ${signedPosition}, for ${signingFor}, from ${answeredFromAddress}`;
}

/** Where a finished request's signed copy is kept, or null while it is not yet kept. */
export function signedCopyWords({ signedVersionNumber }: DocumentSigningRequest): string | null {
	if (signedVersionNumber === null) return null;
	return `The signed copy, with its signing certificate, is kept as version ${signedVersionNumber}`;
}
