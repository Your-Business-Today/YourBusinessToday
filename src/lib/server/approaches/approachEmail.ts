import { companyDetails } from '$lib/data/companyDetails';
import { approachEmailHtml } from './approachEmailHtml';
import { approachFooterOf, oneClickOptOutAddress, optOutAddress } from '$lib/data/approaches/approachFooter';
import { approachSender } from './approachSender';
import { paragraphsBeforePicture } from '$lib/data/approaches/picturePlace';
import { paragraphsOf } from '$lib/data/approaches/paragraphFindings';
import type { ApproachPicture } from '$lib/data/approaches/approachPicture';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const blankLine = '\n\n';
const signatureDivider = '--';
const oneClickPost = 'List-Unsubscribe=One-Click';

/**
 * The approach as it leaves: the drafted words, then why we are writing, who we are and the line to stop any more, as
 * plain text alone, so there is no HTML for a tracking pixel or a rewritten link to sit in; only an email a person put
 * a picture on goes as a page too, beside the same words as plain text. Replies go to the reply address, the one the
 * site receives once the inbound route is set up and consulting until then.
 */
export function approachEmailOf(approach: ProspectApproach, replyAddress = companyDetails.consultingEmail, picture: ApproachPicture | null = null): TransactionalEmail {
	const footer = approachFooterOf(approach.firmName, optOutAddress(approach.optOutToken));
	return {
		from: approachSender,
		to: approach.toEmail,
		subject: approach.subject,
		text: [...wordsWithPicture(approach.body, picture), signatureDivider, footer].join(blankLine),
		...(picture === null ? {} : { html: approachEmailHtml(approach.body, picture, footer) }),
		replyTo: replyAddress,
		headers: { 'List-Unsubscribe': `<${oneClickOptOutAddress(approach.optOutToken)}>`, 'List-Unsubscribe-Post': oneClickPost }
	};
}

function wordsWithPicture(body: string, picture: ApproachPicture | null): string[] {
	const paragraphs = paragraphsOf(body);
	if (picture === null) return paragraphs;
	return paragraphs.toSpliced(paragraphsBeforePicture(body), 0, `${picture.words}\n${picture.link}`);
}
