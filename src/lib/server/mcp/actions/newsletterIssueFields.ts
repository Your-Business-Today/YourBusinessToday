import { newsletterIssueLimits } from '$lib/data/newsletter/newsletterIssueRules';
import { readText, textField } from '../actionTypes';
import { validateNewsletterIssue } from '$lib/data/newsletter/validateNewsletterIssue';
import type { NewsletterIssueWording } from '$lib/data/newsletter/newsletterIssue';

export const issueIdField = { issueId: textField('The issue id, as list_newsletter_issues or draft_newsletter_issue gives it') };

export const issueWordingFields = {
	subject: textField(`The subject line, at most ${newsletterIssueLimits.longestSubject} characters`),
	previewText: textField(`The line an inbox shows beside the subject, at most ${newsletterIssueLimits.longestPreview} characters`),
	body: textField(`The issue in Markdown, as the newsletter skill shapes it, at most ${newsletterIssueLimits.longestBody} characters`)
};

/** The issue's words as sent, checked against their columns: the words, or the one thing wrong with them. */
export function readValidIssueWording(input: Record<string, unknown>): NewsletterIssueWording | string {
	const wording = { subject: readText(input, 'subject'), previewText: readText(input, 'previewText'), body: readText(input, 'body') };
	return validateNewsletterIssue(wording);
}
