import { companyDetails } from '$lib/data/companyDetails';
import { approachFooterOf, oneClickOptOutAddress, optOutAddress } from '$lib/data/approaches/approachFooter';
import { approachSender } from './approachSender';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const paragraphBreak = /\n\s*\n/;
const blankLine = '\n\n';
const signatureDivider = '--';
const oneClickPost = 'List-Unsubscribe=One-Click';

/**
 * The approach as it leaves: the drafted words, then why we are writing, who we are and the line to stop any more, as
 * plain text alone, so there is no HTML for a tracking pixel or a rewritten link to sit in; replies go to the reply
 * address, the one the site receives once the inbound route is set up and consulting until then.
 */
export function approachEmailOf(approach: ProspectApproach, replyAddress = companyDetails.consultingEmail): TransactionalEmail {
	const footer = approachFooterOf(approach.firmName, optOutAddress(approach.optOutToken));
	return {
		from: approachSender,
		to: approach.toEmail,
		subject: approach.subject,
		text: [paragraphsOf(approach.body), signatureDivider, footer].join(blankLine),
		replyTo: replyAddress,
		headers: { 'List-Unsubscribe': `<${oneClickOptOutAddress(approach.optOutToken)}>`, 'List-Unsubscribe-Post': oneClickPost }
	};
}

function paragraphsOf(body: string): string {
	return body.split(paragraphBreak).map((paragraph) => paragraph.trim()).join(blankLine);
}
