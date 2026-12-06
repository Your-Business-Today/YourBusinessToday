import { escapeHtml } from '$lib/data/escapeHtml';
import { emailButtonHtml, fallbackLinkHtml, renderEmailFrame } from './emailFrame';
import { emailStyles } from './emailLook';

/** What the contract pack email says: whom it greets, whose pack it is, the documents in it and the link to them. */
export type ContractPackEmail = { contactName: string; clientName: string; documentTitles: string[]; packUrl: string };

export function contractPackEmailSubject(clientName: string): string {
	return `Your contract with Your Business Today, for ${clientName} to sign`;
}

export function renderContractPackEmail(email: ContractPackEmail): string {
	const documents = email.documentTitles.map((title) => `<li>${escapeHtml(title)}</li>`).join('');
	return renderEmailFrame(`
		<h1 style="${emailStyles.heading}">Hello ${escapeHtml(email.contactName)}</h1>
		<p style="${emailStyles.text}">
			${escapeHtml(email.clientName)}'s contract with Your Business Today is ready for you in your client portal.
			Read each document, comment on any clause you want to discuss, and accept and sign each one there.
		</p>
		<ul style="${emailStyles.list}">${documents}</ul>
		${emailButtonHtml(email.packUrl, 'Read and sign')}
		${fallbackLinkHtml(email.packUrl)}`);
}
