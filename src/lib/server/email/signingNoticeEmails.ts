import { escapeHtml } from '$lib/data/escapeHtml';
import { renderEmailFrame } from './emailFrame';
import { emailStyles } from './emailLook';

/** Which document a notice is about, and for whom it was sent. */
export type SignedDocumentNamed = { ownerName: string; documentTitle: string };

/** A signer's answer as the sender is told of it: who, and the reason when they declined. */
export type SignerAnswerNotice = SignedDocumentNamed & { signerName: string; signingFor: string | null; declineReason: string | null };

export function signerAnswerSubject(notice: SignerAnswerNotice): string {
	const verb = notice.declineReason === null ? 'signed' : 'declined to sign';
	return `${notice.signerName} ${verb} "${notice.documentTitle}"`;
}

function answerSentenceHtml(notice: SignerAnswerNotice): string {
	const signer = escapeHtml(notice.signerName);
	const title = `<strong>${escapeHtml(notice.documentTitle)}</strong>`;
	if (notice.declineReason !== null) return `${signer} declined to sign ${title}, so the request has ended. They said: ${escapeHtml(notice.declineReason)}`;
	return `${signer} signed ${title} for ${escapeHtml(notice.signingFor ?? notice.signerName)}.`;
}

/** The email telling the sender a signer has signed or declined. */
export function renderSignerAnswerEmail(notice: SignerAnswerNotice): string {
	return renderEmailFrame(`
		<h1 style="${emailStyles.heading}">${escapeHtml(notice.ownerName)}: a signing update</h1>
		<p style="${emailStyles.text}">${answerSentenceHtml(notice)}</p>
		<p style="${emailStyles.smallPrint}">Where the signing stands is on the document's page in Your Business Today.</p>`);
}

export function signedCopySubject(named: SignedDocumentNamed): string {
	return `Signed by everyone: "${named.documentTitle}"`;
}

/** The email carrying the finished signed copy to every signer and to the sender. */
export function renderSignedCopyEmail(named: SignedDocumentNamed & { recipientName: string }): string {
	return renderEmailFrame(`
		<h1 style="${emailStyles.heading}">Hello ${escapeHtml(named.recipientName)}</h1>
		<p style="${emailStyles.text}">
			Everyone has signed <strong>${escapeHtml(named.documentTitle)}</strong> for ${escapeHtml(named.ownerName)}.
			The signed copy is attached, with a closing page recording each signature.
		</p>
		<p style="${emailStyles.smallPrint}">Please keep it for your records.</p>`);
}
