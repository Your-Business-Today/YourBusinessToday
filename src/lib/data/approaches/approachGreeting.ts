import { paragraphsOf } from './paragraphFindings';

/**
 * An approach greets someone by name only when it goes to their own mailbox, their name in the address such as
 * alex@ or alex.smith@. To a shared address such as sales@ or info@ it greets nobody by name (James, 7 Dec 2026).
 */
export const genericGreeting = 'Hello,';

const greetingLine = /^(hi|hello|hey|dear|good morning|good afternoon|morning|afternoon)\s+(.+?)[,!.]?$/i;
const nobodyInParticular = /^(there|all|everyone|team|sir or madam|sir\/madam|.+\s+team)$/i;
const mailboxWordSeparators = /[._+\-\d]+/;
const wordSeparators = /\s+/;
const nothingDrafted = ' Nothing was drafted.';

/** The first name the email's greeting calls someone by, or null when it greets nobody by name. */
export function greetedNameOf(body: string): string | null {
	const [opening = ''] = paragraphsOf(body);
	const greeting = greetingLine.exec(opening);
	if (greeting === null) return null;
	const addressed = greeting[2].trim();
	if (nobodyInParticular.test(addressed)) return null;
	const [firstName] = addressed.split(wordSeparators);
	return firstName;
}

/** Whether the address is the named person's own mailbox: a word before its @ starts with their name. */
export function isMailboxOf(toEmail: string, firstName: string): boolean {
	const [mailbox] = toEmail.toLowerCase().split('@');
	const name = firstName.toLowerCase();
	return mailbox.split(mailboxWordSeparators).some((word) => word.startsWith(name));
}

/** Why the greeting does not fit the address, or null when it does. */
export function greetingRefusal(body: string, toEmail: string): string | null {
	const firstName = greetedNameOf(body);
	if (firstName === null) return null;
	if (isMailboxOf(toEmail, firstName)) return null;
	return (
		`The email greets ${firstName} but goes to ${toEmail}, which is not ${firstName}'s own mailbox. Greet by name only ` +
		`when the name is in the address. Open with "${genericGreeting}" instead.${nothingDrafted}`
	);
}

/** The body with its greeting swapped for the generic one, everything after it kept as written. */
export function withGenericGreeting(body: string): string {
	const [, ...afterGreeting] = paragraphsOf(body);
	return [genericGreeting, ...afterGreeting].join('\n\n');
}

/** The body as it reads to the address: its greeting made generic when it names someone the address does not. */
export function greetingFittedTo(body: string, toEmail: string): string {
	const isFitting = greetingRefusal(body, toEmail) === null;
	return isFitting ? body : withGenericGreeting(body);
}
