import { companyDetails } from '$lib/data/companyDetails';

/** The limits on a handle, stated once and mirrored by migration 0504 and the form. */
export const mailHandleLimits = {
	shortestHandle: 3,
	longestHandle: 30,
	pattern: '[a-z0-9][a-z0-9\\-]*[a-z0-9]'
} as const;

const handleShape = new RegExp(`^${mailHandleLimits.pattern}$`);

/** Words no company may hold, because they name the mail system itself or a role every domain keeps. */
export const reservedHandles = [
	'abuse',
	'admin',
	'administrator',
	'billing',
	'consulting',
	'help',
	'hostmaster',
	'info',
	'mail',
	'mailer-daemon',
	'noreply',
	'no-reply',
	'postmaster',
	'reply',
	'root',
	'security',
	'staff',
	'support',
	'webmaster',
	'ybt'
];

/** The handle an organisation chose, and the address made from it. */
export type MailHandle = { organisationId: string; handle: string; address: string; chosenAt: string };

export const mailHandleRefusals = {
	shape: `A handle is ${mailHandleLimits.shortestHandle} to ${mailHandleLimits.longestHandle} lower-case letters, digits or hyphens, starting and ending with a letter or digit, such as harbour-lane.`,
	reserved: 'That handle is kept for the mail system itself. Choose another.',
	taken: 'Another company already holds that handle. Choose another.',
	alreadyChosen: 'This organisation has chosen its handle already, and it is fixed. Only Your Business Today staff change it.',
	noneChosen: 'This organisation has not chosen a handle yet, so there is none to change.',
	notStaff: 'Only Your Business Today staff change a handle once it is chosen.'
} as const;

/** The address made from a handle, on the subdomain James chose on 17 Dec 2026. */
export function mailAddressOf(handle: string): string {
	return `${handle}@${companyDetails.companyMailDomain}`;
}

/** The handle as given, checked whole: anything that does not fit is refused, never trimmed or lower-cased. */
export function validateMailHandle(given: unknown): string | { refusal: string } {
	if (typeof given !== 'string') return { refusal: mailHandleRefusals.shape };
	const isTooShort = given.length < mailHandleLimits.shortestHandle;
	const isTooLong = given.length > mailHandleLimits.longestHandle;
	if (isTooShort || isTooLong || !handleShape.test(given)) return { refusal: mailHandleRefusals.shape };
	if (reservedHandles.includes(given)) return { refusal: mailHandleRefusals.reserved };
	return given;
}
