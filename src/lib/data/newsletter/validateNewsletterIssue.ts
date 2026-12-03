import { newsletterIssueLimits } from './newsletterIssueRules';
import type { NewsletterIssueWording } from './newsletterIssue';

const refusals = {
	noSubject: 'Give the issue a subject line.',
	longSubject: `Keep the subject to ${newsletterIssueLimits.longestSubject} characters.`,
	longPreview: `Keep the preview text to ${newsletterIssueLimits.longestPreview} characters.`,
	noBody: 'Give the issue a body, in Markdown.',
	longBody: `Keep the body to ${newsletterIssueLimits.longestBody} characters.`
};

/** The issue's words, or the one thing wrong with them, checked against the columns of migration 0309 before anything is written. */
export function validateNewsletterIssue(wording: NewsletterIssueWording): NewsletterIssueWording | string {
	const { subject, previewText, body } = wording;
	if (subject === '') return refusals.noSubject;
	if (subject.length > newsletterIssueLimits.longestSubject) return refusals.longSubject;
	if (previewText.length > newsletterIssueLimits.longestPreview) return refusals.longPreview;
	if (body === '') return refusals.noBody;
	if (body.length > newsletterIssueLimits.longestBody) return refusals.longBody;
	return wording;
}
