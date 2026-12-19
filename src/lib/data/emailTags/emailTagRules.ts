import type { FiledEmail } from '$lib/data/filedEmailRules';

/** The kinds of thing in an organisation a filed email is tagged to, mirrored by migration 0508. */
export const emailTagKinds = {
	document: 'document',
	brainPage: 'brain_page',
	customer: 'customer',
	supplier: 'supplier',
	lead: 'lead'
} as const;

export type EmailTagKind = (typeof emailTagKinds)[keyof typeof emailTagKinds];

export const emailTagKindLabels: Record<EmailTagKind, string> = {
	document: 'document',
	brain_page: 'Business Brain page',
	customer: 'customer',
	supplier: 'supplier',
	lead: 'lead'
};

export const everyEmailTagKind = Object.values(emailTagKinds);

/** One thing an email is tagged to. */
export type EmailTagTarget = { kind: EmailTagKind; id: string };

/** An email shown on a document, a record or a Brain page: filed there when it has no tag, else tagged to it. */
export type EmailOnRecord = FiledEmail & { tagId: string | null; isAttachment: boolean };

/** A filed email a person may pick to tag, named as a list shows it. */
export type TaggableEmail = { id: string; label: string };

/** The most filed emails offered to tag on a page, the latest first. */
export const mostTaggableEmails = 20;

export const emailTagRefusals = {
	kind: `The recordKind is one of ${everyEmailTagKind.join(', ')}.`,
	noSuchEmail:
		'No email of that filedEmailId is filed for this organisation. An email is filed first, with file_email_to_organisation_record, and tagged after.',
	noSuchTarget: 'The organisation holds nothing of that kind and id to tag the email to.',
	attachmentIsADocument: 'Only a tag to a document can be marked as the email\'s attachment.',
	noSuchTag: 'No tag of that id is kept for an organisation you are on, or it has been taken off already.'
} as const;

export function isEmailTagKind(candidate: string): candidate is EmailTagKind {
	return everyEmailTagKind.some((kind) => kind === candidate);
}
