import { validateIsoDate } from '$lib/data/books/isoDate';
import type { BillDetails } from './supplierRegister';
import { fileUrlRefusal, supplierLimits, supplierRefusals } from './supplierRules';

type BillFields = Record<string, unknown>;

const textOf = (fields: BillFields, name: string) => String(fields[name] ?? '').trim();

/** Whether the person gave any bill detail at all, so a cost recorded without one keeps no bill. */
export function hasBillDetails(fields: BillFields): boolean {
	return ['reference', 'dueOn', 'fileUrl'].some((name) => textOf(fields, name) !== '');
}

/** The bill details as given, each checked against its column, or the first refusal naming the field and its limit. */
export function readBillDetails(fields: BillFields): BillDetails | string {
	const reference = textOf(fields, 'reference');
	const dueOn = textOf(fields, 'dueOn');
	const fileUrl = textOf(fields, 'fileUrl');
	if (reference.length > supplierLimits.longestReference) return supplierRefusals.referenceTooLong;
	const dueOnRefusal = dueOn === '' ? null : validateIsoDate('dueOn', dueOn);
	const linkRefusal = fileUrlRefusal(fileUrl);
	const refusal = dueOnRefusal ?? linkRefusal;
	if (refusal !== null) return refusal;
	return { reference, dueOn: dueOn === '' ? null : dueOn, fileUrl };
}
