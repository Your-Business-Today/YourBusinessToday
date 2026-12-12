import { formatUkDayAndTime } from '$lib/data/britishDate';
import { headingRowOf, penStyles, rowOf } from '$lib/server/books/invoicePdf/invoicePdfRows';
import { signatureMethodWords, type SigningCertificate } from '$lib/projectDocuments/signing/signingCertificate';
import type { DocumentSigner, SignatureEvidence } from '$lib/projectDocuments/signing/documentSigning';
import type { TextRow } from '$lib/server/books/invoicePdf/pdfPen';

const notRecorded = 'not recorded';

const momentOf = (moment: string | null) => (moment === null ? notRecorded : formatUkDayAndTime(moment));

/** The opening of the closing page: what was signed, for whom, and when it was sent and finished. */
export function certificateOpeningRows(certificate: SigningCertificate): TextRow[] {
	return [
		rowOf('Signing certificate', penStyles.title),
		rowOf(`${certificate.documentTitle}, version ${certificate.versionNumber}`, penStyles.partyName),
		rowOf(`Sent for ${certificate.ownerName} by ${certificate.senderName} at ${formatUkDayAndTime(certificate.sentAt)}`, penStyles.body),
		rowOf(`Signed by everyone at ${formatUkDayAndTime(certificate.completedAt)}`, penStyles.body),
		rowOf(`Fingerprint of version ${certificate.versionNumber}: ${certificate.versionFingerprint}`, penStyles.muted),
		rowOf(signatureMethodWords, penStyles.muted)
	];
}

function evidenceRows(evidence: SignatureEvidence): TextRow[] {
	return [
		rowOf(`${evidence.signedName}, ${evidence.signedPosition}, for ${evidence.signingFor}`, penStyles.partyName),
		rowOf(`Agreed to sign electronically at ${formatUkDayAndTime(evidence.agreedToSignElectronicallyAt)}`, penStyles.body),
		rowOf(`Signed from address ${evidence.answeredFromAddress}`, penStyles.body),
		rowOf(`In the browser ${evidence.answeredInBrowser}`, penStyles.muted),
		rowOf(`Fingerprint of what they signed: ${evidence.signedFingerprint}`, penStyles.muted)
	];
}

/** One signer's record as the closing page prints it: who was asked, where the link went, and how and when they signed. */
export function signerRecordRows(signer: DocumentSigner): TextRow[] {
	const evidence = signer.evidence === null ? [] : evidenceRows(signer.evidence);
	return [
		headingRowOf(`Signer ${signer.position}`),
		rowOf(`Asked: ${signer.name}, link emailed to ${signer.email}`, penStyles.body),
		rowOf(`Opened at ${momentOf(signer.openedAt)}; signed at ${momentOf(signer.signedAt)}`, penStyles.body),
		...evidence
	];
}
