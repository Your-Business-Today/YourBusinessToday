import { keptDateOf, keptTextOf } from '../requests/requestReadings';
import type { ArchivedFirm } from './archivedFirm';

type Fact = { label: string; value: string };

const notRecorded = 'Not recorded';
const noAddress = 'Not recorded — the PO will print no address';

/** The Details panel: what the firm's purchase orders printed and what the accounts keyed on, as the portal listed it. */
export function firmDetailsOf(firm: ArchivedFirm): Fact[] {
	const { addressLines } = firm;
	const facts: (Fact | null)[] = [
		{ label: 'Address', value: addressLines.length === 0 ? noAddress : addressLines.join('\n') },
		{ label: 'Phone', value: orNotRecorded(firm.phone) },
		whenHeld('Mobile', firm.mobile),
		{ label: 'Payment terms', value: `${firm.paymentTermsDays} days` },
		{ label: 'CIS status', value: orNotRecorded(firm.cisStatus) },
		whenHeld('VAT number', firm.vatNumber),
		{ label: 'Category', value: firm.categoryName },
		whenHeld('Website', firm.website)
	];
	return facts.filter((fact) => fact !== null);
}

/** The CIS verification panel's three facts, or none where no verification was recorded. */
export function cisVerificationOf(firm: ArchivedFirm): Fact[] {
	const { cisStatus, cisVerificationNumber, cisVerifiedOn } = firm;
	const isRecorded = [cisStatus, cisVerificationNumber, cisVerifiedOn].some((value) => value.trim() !== '');
	if (!isRecorded) return [];
	return [
		{ label: 'Status', value: keptTextOf(cisStatus) },
		{ label: 'Verification number', value: keptTextOf(cisVerificationNumber) },
		{ label: 'Verified on', value: keptDateOf(cisVerifiedOn) }
	];
}

function orNotRecorded(value: string): string {
	return value.trim() === '' ? notRecorded : value;
}

function whenHeld(label: string, value: string): Fact | null {
	if (value.trim() === '') return null;
	return { label, value };
}
