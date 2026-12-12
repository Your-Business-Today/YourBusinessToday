import { defaultDaysOpen, documentSigningLimits as limits, everySigningOrder, type SigningOrder } from '$lib/data/documentSigningRules';
import { checkOptionalWords, checkRequiredWords, type FieldCheck } from '$lib/data/fieldChecks';
import { isEmailShaped } from '$lib/data/emailShape';
import type { SignerNamed, SigningAsked } from './documentSigning';

const isoDateShape = /^\d{4}-\d{2}-\d{2}$/;
const millisecondsInADay = 86_400_000;
const isoDateLength = 10;

export const signersRefusal = `signers is everyone asked to sign, in order: between 1 and ${limits.mostSigners}, each with a name of at most ${limits.longestSignerName} characters and an email address`;
export const signingOrderRefusal = `signingOrder is one of ${everySigningOrder.join(', ')}`;
export const expiresOnRefusal = `expiresOn is the last day the links open, as YYYY-MM-DD, left out for ${defaultDaysOpen} days from today: from today to ${limits.longestDaysOpen} days ahead`;
export const messageRefusal = `message is the note sent with the links: at most ${limits.longestMessage} characters`;

function checkSigner(value: unknown): SignerNamed | null {
	if (typeof value !== 'object' || value === null) return null;
	const { name, email } = value as Record<string, unknown>;
	const checkedName = checkRequiredWords(name, limits.longestSignerName, signersRefusal);
	const checkedEmail = checkRequiredWords(email, limits.longestEmail, signersRefusal);
	if ('refusal' in checkedName || 'refusal' in checkedEmail) return null;
	if (!isEmailShaped(checkedEmail.value)) return null;
	return { name: checkedName.value, email: checkedEmail.value.toLowerCase() };
}

export function checkSigners(value: unknown): FieldCheck<SignerNamed[]> {
	const isFittingList = Array.isArray(value) && value.length >= 1 && value.length <= limits.mostSigners;
	if (!isFittingList) return { refusal: signersRefusal };
	const signers = value.map(checkSigner);
	if (signers.includes(null)) return { refusal: signersRefusal };
	return { value: signers as SignerNamed[] };
}

export function checkSigningOrder(value: unknown): FieldCheck<SigningOrder> {
	const isKnown = everySigningOrder.includes(value as SigningOrder);
	if (!isKnown) return { refusal: signingOrderRefusal };
	return { value: value as SigningOrder };
}

/** The last day the links open when the sender names none: a set number of days from today. */
export function defaultExpiryFrom(ukToday: string): string {
	const expiry = new Date(Date.parse(ukToday) + defaultDaysOpen * millisecondsInADay);
	return expiry.toISOString().slice(0, isoDateLength);
}

/** The last day the links open, the default when left out: a real date, not before today and not further ahead than the longest a request stays open. */
export function checkExpiresOn(value: unknown, ukToday: string): FieldCheck<string> {
	if (value === undefined || value === '') return { value: defaultExpiryFrom(ukToday) };
	if (typeof value !== 'string' || !isoDateShape.test(value)) return { refusal: expiresOnRefusal };
	const daysAhead = (Date.parse(value) - Date.parse(ukToday)) / millisecondsInADay;
	const isWithinReach = daysAhead >= 0 && daysAhead <= limits.longestDaysOpen;
	if (!isWithinReach) return { refusal: expiresOnRefusal };
	return { value };
}

export function checkSigningMessage(value: unknown): FieldCheck<string | null> {
	const check = checkOptionalWords(value ?? undefined, limits.longestMessage, messageRefusal);
	if ('refusal' in check) return check;
	return { value: check.value === '' ? null : check.value };
}

/** Everything a request to sign asks, checked against its columns, or the refusal of the first field that does not fit. */
export function validateSigningAsked(input: Record<string, unknown>, documentId: string, ukToday: string): SigningAsked | string {
	const signers = checkSigners(input.signers);
	if ('refusal' in signers) return signers.refusal;
	const signingOrder = checkSigningOrder(input.signingOrder);
	if ('refusal' in signingOrder) return signingOrder.refusal;
	const expiresOn = checkExpiresOn(input.expiresOn, ukToday);
	if ('refusal' in expiresOn) return expiresOn.refusal;
	const message = checkSigningMessage(input.message);
	if ('refusal' in message) return message.refusal;
	return { documentId, signers: signers.value, signingOrder: signingOrder.value, expiresOn: expiresOn.value, message: message.value };
}
