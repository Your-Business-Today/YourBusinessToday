import { dayInWords } from './dayInWords';
import { serviceEndConfirmationStates as states, wordingOf, type ServiceEndConfirmation, type ServiceEndEmail } from './serviceEndConfirmation';

const stateSentences: Record<string, (confirmation: ServiceEndConfirmation) => string> = {
	[states.held]: (confirmation) => `Held for staff, not sent: ${confirmation.heldReason}`,
	[states.drafted]: (confirmation) => `Drafted to ${recipientOf(confirmation)}, waiting for one press to send.`,
	[states.sent]: (confirmation) => `Sent to ${recipientOf(confirmation)} on ${dayInWords((confirmation.sentAt ?? '').slice(0, 10))}, copied to consulting@.`,
	[states.withdrawn]: () => 'Withdrawn: the end date changed before it was sent.'
};

/** One confirmation as a person reads it: whose service ends when, where it stands, and the email itself. */
export function describeServiceEndConfirmation(confirmation: ServiceEndConfirmation, organisationName: string): string {
	const heading = `${organisationName}, service ending ${dayInWords(confirmation.endsOn)} (id ${confirmation.id}).`;
	const standing = stateSentences[confirmation.state](confirmation);
	return `${heading} ${standing}${emailText(confirmation.email)}`;
}

function emailText(email: ServiceEndEmail | null): string {
	if (email === null) return '';
	return `\n\nSubject: ${email.subject}\n\n${wordingOf(email)}`;
}

function recipientOf(confirmation: ServiceEndConfirmation): string {
	const recipient = confirmation.recipient;
	if (recipient === null) return 'nobody yet';
	return `${recipient.name} <${recipient.email}>`;
}
