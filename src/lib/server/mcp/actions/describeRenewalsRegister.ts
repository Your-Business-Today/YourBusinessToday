import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { kindWords, noRegisterRowsMessage, registerKeepingRule, whoseWords } from '$lib/components/deadlines/renewalsRegisterWords';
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
	return `- Expires ${dayInWords(row.expiresOn)}: ${row.title} (${kindWords(row)}, ${whoseWords(row)}). Owner ${row.ownerName}; ${document}. entryId ${row.id}.`;
}
