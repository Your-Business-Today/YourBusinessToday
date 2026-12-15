import { keptDateOf, keptTextOf } from '../variations/variationReadings';
import { folderNameOf, type ArchivedFormFolder } from './formFolders';
import type { ArchivedFormSubmission } from './formSubmissions';

type Fact = { label: string; value: string };

/** The facts the portal showed above a submission's answers. */
export function formSubmissionFactsOf(submission: ArchivedFormSubmission, folders: ArchivedFormFolder[]): Fact[] {
	return [
		{ label: 'Form', value: submission.formTitle },
		{ label: 'From', value: keptTextOf(submission.submitterName) },
		{ label: 'Filed under', value: folderNameOf(folders, submission.folderId) },
		{ label: 'Received', value: keptDateOf(submission.submittedAt) },
		{ label: 'Came by', value: submission.linkText },
		{ label: 'Sent to', value: keptTextOf(submission.sentToEmail) },
		{ label: 'Sent by', value: keptTextOf(submission.sentByName) },
		{ label: 'Status', value: submission.statusName },
		{ label: 'Handled by', value: keptTextOf(submission.handledByEmail) },
		{ label: 'Handled', value: keptDateOf(submission.handledAt) }
	];
}

/** What the portal had already taken out of the submission before it was exported, if anything. */
export function formSubmissionNoteOf(submission: ArchivedFormSubmission): string {
	if (submission.isDestroyed) return 'The portal destroyed this form at the end of its keeping period, so its answers are gone.';
	if (submission.redactedAt !== '') return `The portal removed this form's personal answers on ${keptDateOf(submission.redactedAt)}.`;
	return '';
}
