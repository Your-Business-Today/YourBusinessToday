import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { preOnboardingLimits, replyInterest, type ReplyInterest } from './preOnboardingRules';
import { validateOneAddress } from '$lib/data/emailAddressList';

/** A reply to an approach as the connector's door takes it, checked against the columns before anything is read. */
export type ApproachReplyGiven = { fromEmail: string; companyNumber: string | null; interest: ReplyInterest; summary: string };

const interests: string[] = Object.values(replyInterest);
const nothingRecorded = ' Nothing was recorded.';

function isReplyInterest(candidate: string): candidate is ReplyInterest {
	return interests.includes(candidate);
}

function numberOrNothing(given: string): string | null {
	if (given === '') return null;
	return normaliseCompanyNumber(given);
}

/** Checks each field of a recorded reply against its limit; refuses, never cuts or guesses. */
export function validateApproachReply(fromEmail: string, companyNumberGiven: string, interest: string, summary: string): ApproachReplyGiven | string {
	const addressRefusal = validateOneAddress(fromEmail);
	if (addressRefusal !== null) return `fromEmail: ${addressRefusal}${nothingRecorded}`;
	const companyNumber = numberOrNothing(companyNumberGiven);
	const numberRefusal = companyNumber === null ? null : validateCompanyNumber(companyNumber);
	if (numberRefusal !== null) return `companyNumber: ${numberRefusal}${nothingRecorded}`;
	if (!isReplyInterest(interest)) return `interest is one of ${interests.join(' or ')}.${nothingRecorded}`;
	if (summary === '') return `summary: say in a line what they replied.${nothingRecorded}`;
	if (summary.length > preOnboardingLimits.longestReplySummary) return `summary: at most ${preOnboardingLimits.longestReplySummary} characters.${nothingRecorded}`;
	return { fromEmail, companyNumber, interest, summary };
}
