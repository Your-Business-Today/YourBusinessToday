import { companyDetails } from '$lib/data/companyDetails';
import { approachSender } from './approachSender';
import { escapeHtml } from '$lib/data/escapeHtml';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const paragraphBreak = /\n\s*\n/;
const lineBreak = /\n/g;

/** The page a firm opens to stop approach emails, named by the approach's own token so no one else's can be stopped. */
export function optOutAddress(optOutToken: string): string {
	return `${companyDetails.websiteUrl}/approach/stop/${optOutToken}`;
}

/** The approach as it leaves: the drafted words, who we are, and the line to stop any more; replies come to consulting. */
export function approachEmailOf(approach: ProspectApproach): TransactionalEmail {
	const stopAddress = optOutAddress(approach.optOutToken);
	return {
		from: approachSender,
		to: approach.toEmail,
		subject: approach.subject,
		html: `${paragraphsOf(approach.body)}${footerHtml(stopAddress)}`,
		replyTo: companyDetails.consultingEmail,
		headers: { 'List-Unsubscribe': `<${stopAddress}>` }
	};
}

function paragraphsOf(body: string): string {
	const paragraphs = body.split(paragraphBreak).map((paragraph) => escapeHtml(paragraph.trim()).replace(lineBreak, '<br />'));
	return paragraphs.map((paragraph) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;">${paragraph}</p>`).join('');
}

function footerHtml(stopAddress: string): string {
	const whoWeAre = `${companyDetails.legalName}, registered in ${companyDetails.registeredIn}, number ${companyDetails.registrationNumber}, ${companyDetails.registeredAddress}.`;
	return `<p style="margin:24px 0 0;font-size:12px;line-height:1.6;color:#6c7694;">${escapeHtml(whoWeAre)}<br />
Not for you? <a href="${stopAddress}">Stop emails from us</a> and we will not write again.</p>`;
}
