import { keptDateOf } from '../variations/variationReadings';

/** A sent mailshot as the Marketing page's history listed it. */
export type ArchivedMailshot = {
	mailshotId: string;
	subject: string;
	body: string;
	sentAt: string;
	sentText: string;
	contentCount: number;
	recipientCount: string;
	failedCount: string;
	approvedByEmail: string;
	draftedAt: string;
};

/** One project's brochure as the Marketing page showed it. */
export type ArchivedBrochure = {
	brochureId: string;
	projectName: string;
	title: string;
	story: string;
	contentCount: number;
	statusLine: string;
};

/** The mailshots the portal kept: the draft still waiting, and those sent, newest first. */
export type KeptMailshots = { draft: ArchivedMailshot | null; sent: ArchivedMailshot[] };

const MailshotStatuses = { draft: '0', sent: '1' } as const;
const brochureApproved = '1';
const sentMoment = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London' });
const waitingForApproval = 'Draft: waiting for a director to approve it';

/** The kept mailshots, each with how many pieces of tagged content it was drafted from. */
export function keptMailshotsOf(mailshots: Record<string, string>[], contents: Record<string, string>[]): KeptMailshots {
	const counts = countsBy(contents, 'MailshotId');
	const kept = mailshots.map((fields) => ({ status: fields.Status, mailshot: mailshotOf(fields, counts.get(fields.MailshotId ?? '') ?? 0) }));
	const draft = kept.find(({ status }) => status === MailshotStatuses.draft)?.mailshot ?? null;
	const sent = kept.filter(({ status }) => status === MailshotStatuses.sent).map(({ mailshot }) => mailshot);
	return {
		draft,
		sent: sent.sort((first, second) => second.sentAt.localeCompare(first.sentAt))
	};
}

/** The kept brochures, each under its project's name with who approved it, or that it was waiting. */
export function keptBrochuresOf(brochures: Record<string, string>[], contents: Record<string, string>[], projectNames: Map<string, string>): ArchivedBrochure[] {
	const counts = countsBy(contents, 'BrochureId');
	return brochures.map((fields) => ({
		brochureId: fields.BrochureId ?? '',
		projectName: projectNames.get(fields.ProjectId ?? '') ?? '',
		title: fields.Title ?? '',
		story: fields.Story ?? '',
		contentCount: counts.get(fields.BrochureId ?? '') ?? 0,
		statusLine: brochureStatusLineOf(fields)
	}));
}

function mailshotOf(fields: Record<string, string>, contentCount: number): ArchivedMailshot {
	return {
		mailshotId: fields.MailshotId ?? '',
		subject: fields.Subject ?? '',
		body: fields.Body ?? '',
		sentAt: fields.SentAt ?? '',
		sentText: sentTextOf(fields.SentAt ?? ''),
		contentCount,
		recipientCount: fields.RecipientCount ?? '0',
		failedCount: fields.FailedCount ?? '0',
		approvedByEmail: fields.ApprovedByEmail ?? '',
		draftedAt: fields.DraftedAt ?? ''
	};
}

function brochureStatusLineOf(fields: Record<string, string>): string {
	if (fields.Status !== brochureApproved) return waitingForApproval;
	return `Approved by ${fields.ApprovedByEmail ?? ''} on ${keptDateOf(fields.ApprovedAt ?? '')}`;
}

function countsBy(rows: Record<string, string>[], column: string): Map<string, number> {
	const counts = new Map<string, number>();
	for (const row of rows) counts.set(row[column] ?? '', (counts.get(row[column] ?? '') ?? 0) + 1);
	return counts;
}

function sentTextOf(sentAt: string): string {
	return sentAt === '' ? keptDateOf('') : sentMoment.format(new Date(sentAt));
}
