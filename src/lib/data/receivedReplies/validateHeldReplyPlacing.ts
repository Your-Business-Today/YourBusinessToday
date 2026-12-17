import { isUuid } from '$lib/data/isUuid';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';

/** A held reply and the firm a person says it belongs to, checked before anything is read. */
export type HeldReplyPlacing = { replyId: string; companyNumber: string };

const nothingPlaced = ' Nothing was placed.';

/** Checks the reply's id and the firm's company number; refuses, never guesses. */
export function validateHeldReplyPlacing(replyId: string, companyNumberGiven: string): HeldReplyPlacing | string {
	if (!isUuid(replyId)) return `replyId: give a held reply's id, as list_held_replies gives it.${nothingPlaced}`;
	const companyNumber = normaliseCompanyNumber(companyNumberGiven);
	const numberRefusal = validateCompanyNumber(companyNumber);
	if (numberRefusal !== null) return `companyNumber: ${numberRefusal}${nothingPlaced}`;
	return { replyId, companyNumber };
}
