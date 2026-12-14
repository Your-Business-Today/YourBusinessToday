import { formatPoundsAndPence } from '$lib/data/books/money';
import type { CisDeduction } from './cisDeduction';
import { cisDeductionStatusLabels } from './cisRegistrationRules';

/** The CIS on a bill in a sentence: the labour and materials it splits into, the status and the deduction. */
export function describeCisDeduction(supplier: string, amountBeforeVat: number, deduction: CisDeduction): string {
	const split = `labour ${formatPoundsAndPence(deduction.labour)}, materials ${formatPoundsAndPence(deduction.materials)}`;
	const taken = `${formatPoundsAndPence(deduction.deduction)} CIS at ${cisDeductionStatusLabels[deduction.deductionStatus]}`;
	return `The ${formatPoundsAndPence(amountBeforeVat)} bill before VAT from ${supplier} splits into ${split}; ${taken} is taken off the labour when it is paid.`;
}
