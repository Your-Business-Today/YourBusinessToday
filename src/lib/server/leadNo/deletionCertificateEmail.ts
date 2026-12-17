import { escapeHtml } from '$lib/data/escapeHtml';
import { renderEmailFrame } from '$lib/server/email/emailFrame';
import { emailStyles } from '$lib/server/email/emailLook';

const paragraphBreak = '\n\n';

/** The certificate as an email: its first paragraph the subject and heading, the rest its body. */
export type DeletionCertificateEmail = { subject: string; html: string; text: string };

/** The certificate of deletion the first terms promise to send, written out as the email that carries it. */
export function renderDeletionCertificateEmail(certificate: string): DeletionCertificateEmail {
	const [subject, ...paragraphs] = certificate.split(paragraphBreak);
	const bodyHtml = paragraphs.map((paragraph) => `<p style="${emailStyles.text}">${escapeHtml(paragraph)}</p>`).join('');
	const html = renderEmailFrame(`
		<h1 style="${emailStyles.heading}">${escapeHtml(subject)}</h1>
		${bodyHtml}
		<p style="${emailStyles.smallPrint}">Please keep this for your records. Reply to this email with any question about it.</p>`);
	return { subject, html, text: certificate };
}
