import { formatPoundsAndPence } from '$lib/data/books/money';
import type { CisContractor } from './cisContractor';
import type { CisReturnMonth } from './cisReturnMonths';
import { describeTaxMonth } from './taxMonths';

const keptOrNot = (reference: string) => (reference === '' ? 'not kept yet' : reference);

/** The contractor's own references in a sentence, each said to be missing until it is kept. */
export function describeCisContractor(contractor: CisContractor): string {
	const { employerReference, accountsOfficeReference, uniqueTaxpayerReference } = contractor;
	return `Employer's reference ${keptOrNot(employerReference)}; Accounts Office reference ${keptOrNot(accountsOfficeReference)}; UTR ${keptOrNot(uniqueTaxpayerReference)}.`;
}

function monthLine(month: CisReturnMonth): string {
	const standing = month.filed === null ? 'not marked filed' : 'marked filed';
	const paid = month.subcontractorCount === 0 ? 'nil return' : `${month.subcontractorCount} paid, ${formatPoundsAndPence(month.totals.deduction)} CIS deducted`;
	return `- ${describeTaxMonth(month.taxMonth)} (${month.taxMonth}): ${paid}, ${standing}`;
}

/** The last twelve tax months' returns, each with what it lists and whether it is filed. */
export function describeCisReturnMonths(organisationName: string, contractor: CisContractor, months: CisReturnMonth[]): string {
	return [`${organisationName}'s CIS300 returns, the latest tax month first. ${describeCisContractor(contractor)}`, ...months.map(monthLine)].join('\n');
}
