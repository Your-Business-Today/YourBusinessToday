import type { NewsletterIssueState } from './newsletterIssueRules';

/** What a Claude writes for an issue: the subject, the line an inbox shows beside it, and the body in Markdown. */
export type NewsletterIssueWording = { subject: string; previewText: string; body: string };

/** One issue of YBT Weekly, as kept. */
export type NewsletterIssue = NewsletterIssueWording & {
	id: string;
	state: NewsletterIssueState;
	writtenAt: string;
	approvedAt: string | null;
	approvedBy: string | null;
	sendingStartedAt: string | null;
	sentAt: string | null;
};

/** What one run of a send did, and what it leaves for the next. */
export type NewsletterRun = { sent: number; failed: number; stillToGo: number; sentInAll: number; isEmailUnconfigured: boolean };
