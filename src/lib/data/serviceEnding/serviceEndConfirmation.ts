import type { ServiceEndDates } from './serviceEndDates';

/** Where a confirmation stands: held for staff, drafted for one press, sent, or withdrawn when the end date changed. */
export type ServiceEndConfirmationState = 'held' | 'drafted' | 'sent' | 'withdrawn';

export const serviceEndConfirmationStates = {
	held: 'held',
	drafted: 'drafted',
	sent: 'sent',
	withdrawn: 'withdrawn'
} as const satisfies Record<string, ServiceEndConfirmationState>;

/** Who the confirmation goes to: the client contact the signed contract went to. */
export type ServiceEndRecipient = { contactId: string; name: string; email: string };

/** The email itself, as it is sent and kept in the sent log. */
export type ServiceEndEmail = { subject: string; paragraphs: string[] };

/** One client's confirmation that its service ends: its state, why it is held, the dates, the recipient and the email. */
export type ServiceEndConfirmation = {
	id: string;
	organisationId: string;
	endsOn: string;
	state: ServiceEndConfirmationState;
	heldReason: string;
	dates: ServiceEndDates | null;
	recipient: ServiceEndRecipient | null;
	email: ServiceEndEmail | null;
	recordedAt: string;
	sentAt: string | null;
};

/** Whether one press sends it: drafted, with its dates, recipient and words in place. */
export function isReadyToSend(confirmation: ServiceEndConfirmation): boolean {
	const isDrafted = confirmation.state === serviceEndConfirmationStates.drafted;
	return isDrafted && confirmation.recipient !== null && confirmation.email !== null;
}

/** The email's words as one text, its paragraphs a blank line apart. */
export function wordingOf(email: ServiceEndEmail): string {
	return email.paragraphs.join('\n\n');
}
