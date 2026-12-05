import { companyDetails } from '$lib/data/companyDetails';
import { approachSender } from './approachSender';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const paragraphBreak = /\n\s*\n/;
const blankLine = '\n\n';
const signatureDivider = '--';
const oneClickPost = 'List-Unsubscribe=One-Click';

/** The page a firm opens to stop approach emails, named by the approach's own token so no one else's can be stopped. */
export function optOutAddress(optOutToken: string): string {
	return `${companyDetails.websiteUrl}/approach/stop/${optOutToken}`;
}

/** Where a mail client stops approach emails in one click, without the firm opening a page (RFC 8058). */
export function oneClickOptOutAddress(optOutToken: string): string {
	return `${optOutAddress(optOutToken)}/one-click`;
}

/**
 * The approach as it leaves: the drafted words, who we are, and the line to stop any more, as plain text alone, so
 * there is no HTML for a tracking pixel or a rewritten link to sit in; replies come to consulting.
 */
export function approachEmailOf(approach: ProspectApproach): TransactionalEmail {
	const stopAddress = optOutAddress(approach.optOutToken);
	return {
		from: approachSender,
		to: approach.toEmail,
		subject: approach.subject,
		text: [paragraphsOf(approach.body), signatureDivider, footerOf(stopAddress)].join(blankLine),
		replyTo: companyDetails.consultingEmail,
		headers: { 'List-Unsubscribe': `<${oneClickOptOutAddress(approach.optOutToken)}>`, 'List-Unsubscribe-Post': oneClickPost }
	};
}

function paragraphsOf(body: string): string {
	return body.split(paragraphBreak).map((paragraph) => paragraph.trim()).join(blankLine);
}

function footerOf(stopAddress: string): string {
	const whoWeAre = `${companyDetails.legalName}, registered in ${companyDetails.registeredIn}, number ${companyDetails.registrationNumber}, ${companyDetails.registeredAddress}.`;
	return `${whoWeAre}\nNot for you? Stop emails from us here and we will not write again: ${stopAddress}`;
}
