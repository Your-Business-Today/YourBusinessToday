import { approachLimits } from '$lib/data/approaches/approachRules';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';

/** What a Claude sends to draft an approach, before the firm's address is read from the picked list. */
export type ApproachWording = { companyNumber: string; subject: string; body: string };

/** The wording as sent, the company number in its register form; or the refusal naming the field and its limit. */
export function readApproachWording(companyNumber: string, subject: string, body: string): ApproachWording | string {
	const number = normaliseCompanyNumber(companyNumber);
	const numberRefusal = validateCompanyNumber(number);
	if (numberRefusal !== null) return numberRefusal;
	const subjectRefusal = lengthRefusal('subject', subject, approachLimits.longestSubject);
	if (subjectRefusal !== null) return subjectRefusal;
	const bodyRefusal = lengthRefusal('body', body, approachLimits.longestBody);
	if (bodyRefusal !== null) return bodyRefusal;
	return { companyNumber: number, subject, body };
}

export function lengthRefusal(field: string, value: string, longest: number): string | null {
	const isEmpty = value === '';
	if (isEmpty) return `${field} is needed: the email cannot go without one. Nothing was drafted.`;
	const isTooLong = value.length > longest;
	if (isTooLong) return `${field} is ${value.length} characters; it holds at most ${longest}. Nothing was drafted.`;
	return null;
}
