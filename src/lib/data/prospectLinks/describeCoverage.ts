import { listNames } from './linkedFirm';

/** The linked firms an email was written regarding, and the unsent emails to them it took the place of, when any. */
export type Coverage = { coveredCompanyNumbers: string[]; draftsTakenOut?: number };

/** What an answer adds after "Drafted" or "Rewritten" when the email is regarding linked firms: nothing when it stands alone. */
export function describeCoverage({ coveredCompanyNumbers, draftsTakenOut = 0 }: Coverage): string {
	if (coveredCompanyNumbers.length === 0) return '';
	const replaced = draftsTakenOut === 0 ? '' : `, in place of ${draftsTakenOut} unsent email(s) to them, now taken out`;
	return `, regarding ${listNames(coveredCompanyNumbers)} as well${replaced}: the one email for the linked firms`;
}
