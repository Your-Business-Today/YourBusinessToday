import type { DocumentSigner, DocumentSigningRequest } from './documentSigning';

/** What a signer's own link shows them: who asks, what to sign at the version sent, and where the request stands. */
export type SigningLinkReading = {
	request: DocumentSigningRequest;
	signer: DocumentSigner;
	ownerName: string;
	documentTitle: string;
	mimeType: string;
	documentHtml: string | null;
	viewUrl: string | null;
};
