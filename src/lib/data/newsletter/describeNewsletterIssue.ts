import { newsletterIssueStates } from './newsletterIssueRules';
import type { NewsletterIssue } from './newsletterIssue';

const standings = {
	[newsletterIssueStates.draft]: 'Draft: waiting for approval before it can be sent.',
	[newsletterIssueStates.approved]: 'Approved: ready to send.',
	[newsletterIssueStates.sent]: 'Sent to everyone on the list.'
};

/** Where an issue stands, in one line; an approved issue part way through its send says so. */
export function describeIssueStanding(issue: NewsletterIssue): string {
	const isPartSent = issue.state === newsletterIssueStates.approved && issue.sendingStartedAt !== null;
	if (isPartSent) return 'Approved and part sent: send it again to carry on.';
	return standings[issue.state];
}

/** One line for a list of issues: its subject, where it stands, and its id. */
export function describeIssueInList(issue: NewsletterIssue): string {
	return `- "${issue.subject}", written ${issue.writtenAt.slice(0, 10)}. ${describeIssueStanding(issue)} (id: ${issue.id})`;
}

/** The whole issue as a Claude shows it to the person: the subject, the preview line and the body as written. */
export function describeIssueInFull(issue: NewsletterIssue): string {
	const preview = issue.previewText === '' ? 'none' : issue.previewText;
	return `Subject: ${issue.subject}\nPreview text: ${preview}\n${describeIssueStanding(issue)} (id: ${issue.id})\n\n${issue.body}`;
}
