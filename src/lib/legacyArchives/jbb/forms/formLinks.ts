import type { BadgeTone } from '$lib/components/site/badgeTones';
import { formTitleOf } from './formCatalogue';

/** Where a link or pack the office sent had got to when the portal closed. */
export type FormSendingState = { name: string; tone: BadgeTone };

/** One one-time link the office sent; the link itself was never kept. */
export type ArchivedFormLink = {
	linkId: string;
	formTitle: string;
	personName: string;
	companyName: string;
	email: string;
	sentByName: string;
	sentAt: string;
	openedAt: string;
	usedAt: string;
	expiresAt: string;
	submissionId: string;
	state: FormSendingState;
};

/** One new starter pack the office sent; the link itself was never kept. */
export type ArchivedFormPack = {
	packId: string;
	personName: string;
	email: string;
	engagedAs: string;
	sentByName: string;
	sentAt: string;
	openedAt: string;
	completedAt: string;
	chaseCount: string;
	expiresAt: string;
	state: FormSendingState;
};

const cancelled: FormSendingState = { name: 'Cancelled', tone: 'neutral' };
const cameBack: FormSendingState = { name: 'Came back', tone: 'positive' };
const opened: FormSendingState = { name: 'Opened', tone: 'warning' };
const notOpened: FormSendingState = { name: 'Not opened', tone: 'notStarted' };

/** A sent link from its archived row. */
export function archivedFormLinkOf(fields: Record<string, string>): ArchivedFormLink {
	return {
		linkId: fields.FormInviteId ?? '',
		formTitle: formTitleOf(fields.FormSlug ?? ''),
		personName: fields.PersonName ?? '',
		companyName: fields.CompanyName ?? '',
		email: fields.Email ?? '',
		sentByName: fields.SentByName ?? '',
		sentAt: fields.SentAt ?? '',
		openedAt: fields.OpenedAt ?? '',
		usedAt: fields.UsedAt ?? '',
		expiresAt: fields.ExpiresAt ?? '',
		submissionId: fields.FormSubmissionId ?? '',
		state: stateOf(fields.CancelledAt, fields.UsedAt, fields.OpenedAt)
	};
}

/** A sent pack from its archived row. */
export function archivedFormPackOf(fields: Record<string, string>): ArchivedFormPack {
	return {
		packId: fields.FormPackId ?? '',
		personName: fields.PersonName ?? '',
		email: fields.Email ?? '',
		engagedAs: fields.EngagedAs ?? '',
		sentByName: fields.SentByName ?? '',
		sentAt: fields.SentAt ?? '',
		openedAt: fields.OpenedAt ?? '',
		completedAt: fields.CompletedAt ?? '',
		chaseCount: fields.ChaseCount ?? '',
		expiresAt: fields.ExpiresAt ?? '',
		state: stateOf(fields.CancelledAt, fields.CompletedAt, fields.OpenedAt)
	};
}

function stateOf(cancelledAt = '', finishedAt = '', openedAt = ''): FormSendingState {
	if (cancelledAt !== '') return cancelled;
	if (finishedAt !== '') return cameBack;
	return openedAt !== '' ? opened : notOpened;
}
