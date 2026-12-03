import type { ServiceEndRecipient } from '$lib/data/serviceEnding/serviceEndConfirmation';

/** Whom an email goes to, as its preview names them: Jo Prentice <jo@prentice.example>. */
export function recipientLineOf(recipient: ServiceEndRecipient | null): string | null {
	if (recipient === null) return null;
	return `${recipient.name} <${recipient.email}>`;
}
