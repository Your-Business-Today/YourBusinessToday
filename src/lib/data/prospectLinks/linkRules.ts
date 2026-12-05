import { normaliseCompanyNumber, validateCompanyNumber } from '../prospectRules';

/** Two picked firms a person decides about, in the order prospect_link_decisions (0316) keeps a pair: the lower number first. */
export type FirmPair = { companyNumber: string; otherCompanyNumber: string };

export const pairNeedsTwoFirms = 'A link is between two different firms: give two different company numbers. Nothing was changed.';

/** The pair as written, each number in its register form and the two in the table's order; or the refusal. */
export function readFirmPair(written: string, otherWritten: string): FirmPair | string {
	const numbers = [normaliseCompanyNumber(written), normaliseCompanyNumber(otherWritten)];
	const refusals = numbers.map(validateCompanyNumber).filter((refusal): refusal is string => refusal !== null);
	if (refusals.length > 0) return `${refusals[0]} Nothing was changed.`;
	const [lower, higher] = [...numbers].sort();
	if (lower === higher) return pairNeedsTwoFirms;
	return { companyNumber: lower, otherCompanyNumber: higher };
}
