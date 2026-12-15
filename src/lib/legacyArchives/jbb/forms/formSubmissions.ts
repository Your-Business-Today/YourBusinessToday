import type { BadgeTone } from '$lib/components/site/badgeTones';
import { formTitleOf } from './formCatalogue';

const keptTrue = 'true';
const destroyedStatus = '3';
const statusNames = ['New', 'In progress', 'Handled', 'Destroyed'];
const statusTones: BadgeTone[] = ['progress', 'warning', 'positive', 'neutral'];
const toHandleStatuses = ['0', '1'];

/** One form a person sent in, as the portal's FormSubmissions table kept it. */
export type ArchivedFormSubmission = {
	submissionId: string;
	formSlug: string;
	formTitle: string;
	submitterName: string;
	folderId: string;
	linkText: string;
	sentToEmail: string;
	sentByName: string;
	submittedAt: string;
	statusName: string;
	statusTone: BadgeTone;
	isToHandle: boolean;
	isDestroyed: boolean;
	handledByEmail: string;
	handledAt: string;
	redactedAt: string;
	answersJson: string;
};

/** A submission from its archived row. */
export function archivedFormSubmissionOf(fields: Record<string, string>): ArchivedFormSubmission {
	const status = fields.Status ?? '0';
	const slug = fields.FormSlug ?? '';
	return {
		submissionId: fields.FormSubmissionId ?? '',
		formSlug: slug,
		formTitle: formTitleOf(slug),
		submitterName: fields.SubmitterName ?? '',
		folderId: fields.FormFolderId ?? '',
		linkText: linkTextOf(fields),
		sentToEmail: fields.SentToEmail ?? '',
		sentByName: fields.SentByName ?? '',
		submittedAt: fields.SubmittedAt ?? '',
		statusName: statusNames[Number(status)] ?? statusNames[0],
		statusTone: statusTones[Number(status)] ?? statusTones[0],
		isToHandle: toHandleStatuses.includes(status),
		isDestroyed: status === destroyedStatus || (fields.DestroyedAt ?? '') !== '',
		handledByEmail: fields.HandledByEmail ?? '',
		handledAt: fields.HandledAt ?? '',
		redactedAt: fields.RedactedAt ?? '',
		answersJson: fields.AnswersJson ?? ''
	};
}

/** How the form reached them, as the portal's received list said it. */
function linkTextOf(fields: Record<string, string>): string {
	if ((fields.FormPackId ?? '') !== '') return 'New starter pack';
	if (fields.IsVerifiedLink === keptTrue) return 'One-time link';
	return 'Open address';
}

/** The submissions newest first, as the received list showed them. */
export function newestFirst(submissions: ArchivedFormSubmission[]): ArchivedFormSubmission[] {
	return [...submissions].sort((one, other) => other.submittedAt.localeCompare(one.submittedAt));
}
