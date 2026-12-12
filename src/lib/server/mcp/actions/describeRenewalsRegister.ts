import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { kindWords, noOutOfDateMessage, noRegisterRowsMessage, outOfDateIntroduction, registerKeepingRule, whoseWords } from '$lib/components/deadlines/renewalsRegisterWords';
import { renewalStandingLabels } from '$lib/components/deadlines/renewalStandingWords';
import type { RegisterRow } from '$lib/data/renewalsRegister/renewalEntry';
import type { RenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';

/** The register as the connector answers it: soonest to expire first, each row with its id, whose it is, its owner and its document. */
export function describeRenewalsRegister(organisationName: string, register: RenewalsRegister): string {
	const heading = `${organisationName}'s renewals register, soonest to expire first.`;
	const { rows } = register;
	const lines = rows.length === 0 ? [noRegisterRowsMessage] : rows.map(registerLine);
	return [heading, ...lines, registerKeepingRule].join('\n');
}

function registerLine(row: RegisterRow): string {
	const document = row.documentTitle === '' ? 'no document' : `document "${row.documentTitle}" (documentId ${row.documentId})`;
	const standing = renewalStandingLabels[row.standing];
	return `- Expires ${dayInWords(row.expiresOn)} (${standing}): ${row.title} (${kindWords(row)}, ${whoseWords(row)}). Owner ${row.ownerName}; ${document}. entryId ${row.id}.`;
}

/** The rows to clear, as the connector answers them: each with its id and why it is out of date. */
export function describeOutOfDateRenewals(organisationName: string, rows: RegisterRow[]): string {
	if (rows.length === 0) return noOutOfDateMessage;
	const lines = rows.map((row) => `- ${row.title} (${kindWords(row)}, ${whoseWords(row)}), expired ${dayInWords(row.expiresOn)}: ${renewalStandingLabels[row.standing]}. entryId ${row.id}.`);
	return [`${organisationName}: ${outOfDateIntroduction(rows.length)}`, ...lines].join('\n');
}
