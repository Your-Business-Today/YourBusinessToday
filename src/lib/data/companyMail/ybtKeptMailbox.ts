import { companyDetails } from '$lib/data/companyDetails';
import { gmailThreadLink } from '$lib/data/filedEmailRules';
import { portalAddress } from '$lib/portal/portalAddress';

/** Where an email kept in a company's Inbox opens, whichever company it is: the site finds its company and shows it there. */
export const companyMailPath = '/company-mail';

/** Whether the mailbox is a company's own address, whose mail YBT keeps and Gmail never sees. */
export function isKeptByYbt(mailbox: string): boolean {
	return mailbox.toLowerCase().endsWith(`@${companyDetails.companyMailDomain}`);
}

type OpenableEmail = { mailbox: string; threadId: string };

/** The address that opens a filed email: in the company's Inbox for its own address, in Gmail for any other mailbox. */
export function emailOpenLink(email: OpenableEmail): string {
	if (!isKeptByYbt(email.mailbox)) return gmailThreadLink(email);
	return `${portalAddress.origin}${companyMailPath}/${encodeURIComponent(email.threadId)}`;
}

/** What the link that opens a filed email says. */
export function emailOpenLabel(email: OpenableEmail): string {
	return isKeptByYbt(email.mailbox) ? 'Open in the Inbox' : 'Open in Gmail';
}
