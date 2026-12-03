import type { NewsletterIssue } from '$lib/data/newsletter/newsletterIssue';
import type { NewsletterIssueState } from '$lib/data/newsletter/newsletterIssueRules';

export const newsletterTables = {
	issues: 'newsletter_issues',
	sendings: 'newsletter_sendings',
	signUps: 'newsletter_sign_ups'
} as const;

export const issueColumns = 'id, subject, preview_text, body, state, written_at, approved_at, approved_by, sending_started_at, sent_at';

type IssueRow = {
	id: string;
	subject: string;
	preview_text: string;
	body: string;
	state: NewsletterIssueState;
	written_at: string;
	approved_at: string | null;
	approved_by: string | null;
	sending_started_at: string | null;
	sent_at: string | null;
};

export function parseIssueRow(row: IssueRow): NewsletterIssue {
	return {
		id: row.id,
		subject: row.subject,
		previewText: row.preview_text,
		body: row.body,
		state: row.state,
		writtenAt: row.written_at,
		approvedAt: row.approved_at,
		approvedBy: row.approved_by,
		sendingStartedAt: row.sending_started_at,
		sentAt: row.sent_at
	};
}
