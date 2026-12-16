import { isMailboxAddress } from '$lib/data/gmailFields';
import { trimmedText } from '$lib/data/trimmedText';

/** The mailbox as given, in lower case, or null when it is not one address that fits the column. */
export function readMailboxGiven(given: unknown): string | null {
	const mailbox = trimmedText(given).toLowerCase();
	return isMailboxAddress(mailbox) ? mailbox : null;
}
