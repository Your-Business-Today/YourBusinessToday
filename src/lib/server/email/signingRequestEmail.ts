import { escapeHtml } from '$lib/data/escapeHtml';
import { formatBritishDate } from '$lib/data/britishDate';
import { emailButtonHtml, fallbackLinkHtml, renderEmailFrame } from './emailFrame';
import { emailStyles } from './emailLook';

/** What the email carrying a signing link says: whom it greets, who asks, what to sign, the note, the last day and the link. */
export type SigningRequestEmail = {
	signerName: string;
	senderName: string;
	ownerName: string;
	documentTitle: string;
	message: string | null;
	expiresOn: string;
	signingUrl: string;
	isReminder: boolean;
};

export function signingRequestSubject(email: Pick<SigningRequestEmail, 'ownerName' | 'documentTitle' | 'isReminder'>): string {
	const opening = email.isReminder ? 'Reminder: ' : '';
	return `${opening}${email.ownerName} asks you to sign "${email.documentTitle}"`;
}

function noteHtml(message: string | null): string {
	if (message === null) return '';
	return `<p style="${emailStyles.text}">${escapeHtml(message)}</p>`;
}

export function renderSigningRequestEmail(email: SigningRequestEmail): string {
	return renderEmailFrame(`
		<h1 style="${emailStyles.heading}">Hello ${escapeHtml(email.signerName)}</h1>
		<p style="${emailStyles.text}">
			${escapeHtml(email.senderName)} of ${escapeHtml(email.ownerName)} asks you to read and sign
			<strong>${escapeHtml(email.documentTitle)}</strong>. You need no account: the link below is yours alone.
		</p>
		${noteHtml(email.message)}
		${emailButtonHtml(email.signingUrl, 'Read and sign')}
		<p style="${emailStyles.smallPrint}">The link works until the end of ${formatBritishDate(email.expiresOn)}. Please do not pass it on.</p>
		${fallbackLinkHtml(email.signingUrl)}`);
}
