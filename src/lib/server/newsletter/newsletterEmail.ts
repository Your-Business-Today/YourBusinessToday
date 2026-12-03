import { companyDetails } from '$lib/data/companyDetails';
import { escapeHtml } from '$lib/data/escapeHtml';
import { newsletterName, newsletterPath, newsletterUnsubscribePath } from '$lib/data/newsletterSignUp';
import { newsletterColours, newsletterFonts, newsletterStyles } from './newsletterEmailLook';
import { renderNewsletterBody } from './renderNewsletterBody';
import type { NewsletterIssueWording } from '$lib/data/newsletter/newsletterIssue';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

/** The page a subscriber opens, or their mail client posts to, to leave the list: named by their own token. */
export function unsubscribeAddress(unsubscribeToken: string): string {
	return `${companyDetails.websiteUrl}${newsletterUnsubscribePath}/${unsubscribeToken}`;
}

/** The issue as it reaches one subscriber: YBT's frame, the issue, why they have it, and their own link to leave. */
export function newsletterEmailOf(issue: NewsletterIssueWording, toEmail: string, leaveAddress: string): TransactionalEmail {
	return {
		to: toEmail,
		subject: issue.subject,
		html: newsletterHtml(issue, leaveAddress),
		replyTo: companyDetails.consultingEmail,
		headers: { 'List-Unsubscribe': `<${leaveAddress}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
	};
}

/** The whole email page, as a reader's inbox and the connector's preview both show it. */
export function newsletterHtml(issue: NewsletterIssueWording, leaveAddress: string): string {
	return `<!doctype html><html><body style="margin:0;padding:0;background:${newsletterColours.paper};">
${previewLine(issue.previewText)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${newsletterColours.paper};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
<tr><td style="background:${newsletterColours.night};padding:20px 28px;">${masthead()}</td></tr>
<tr><td style="background:${newsletterColours.sheet};padding:28px;">${renderNewsletterBody(issue.body)}</td></tr>
<tr><td style="padding:20px 28px;">${footer(leaveAddress)}</td></tr>
</table></td></tr></table></body></html>`;
}

function previewLine(previewText: string): string {
	if (previewText === '') return '';
	return `<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(previewText)}</div>`;
}

function masthead(): string {
	const markStyle = `font-family:${newsletterFonts.display};font-size:22px;font-weight:600;color:${newsletterColours.chalk};text-decoration:none;`;
	const signupAddress = `${companyDetails.websiteUrl}${newsletterPath}`;
	return `<a href="${signupAddress}" style="${markStyle}">${newsletterName}<span style="color:${newsletterColours.signal};">.</span></a>`;
}

function footer(leaveAddress: string): string {
	const whoWeAre = `${companyDetails.legalName}, registered in ${companyDetails.registeredIn}, number ${companyDetails.registrationNumber}, ${companyDetails.registeredAddress}.`;
	const whyYouHaveIt = `You are getting ${newsletterName} because you signed up for it at ${companyDetails.websiteHost}.`;
	return `<p style="${newsletterStyles.footer}">${escapeHtml(whyYouHaveIt)} <a href="${leaveAddress}" style="${newsletterStyles.link}">Leave the list</a> in one click.<br />${escapeHtml(whoWeAre)}</p>`;
}
