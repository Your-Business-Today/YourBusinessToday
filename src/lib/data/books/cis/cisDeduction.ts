import { differenceOf, roundToPence } from '$lib/data/books/money';
import { validateMoney } from '$lib/data/books/moneyColumn';
import type { CisRegistration } from './cisRegistration';
import { cisDeductionRates, type CisDeductionStatus } from './cisRegistrationRules';

/** The CIS taken off one bill: its labour and materials, the status and rate it was taken at, and the deduction. */
export type CisDeduction = {
	labour: number;
	materials: number;
	deductionStatus: CisDeductionStatus;
	deductionRate: number;
	deduction: number;
};

/** A subcontractor's bill as CIS reads it: who it is from, its CIS standing if kept, the bill's amount before VAT and whether it is paid. */
export type CisBill = { supplier: string; registration: CisRegistration | null; amountBeforeVat: number; paidOn: string | null };

export const cisDeductionRefusals = {
	noStatus: (supplier: string) =>
		`${supplier} has no CIS status on the supplier register, so no CIS can be taken from it; keep_cis_subcontractor keeps its status first.`,
	alreadyPaid: (supplier: string) => `The bill from ${supplier} is paid already; CIS is taken off a bill before it is paid, as the payment posts it.`,
	labourAboveBill: (amount: number) => `labour is at most the bill's amount before VAT, ${amount}; the rest of it is the bill's materials.`
} as const;

function labourRefusal(labour: number | string, amount: number): string | null {
	if (typeof labour === 'string') return labour;
	return labour > amount ? cisDeductionRefusals.labourAboveBill(amount) : null;
}

/**
 * The deduction on a bill, on its labour alone (VAT is never part of it) at the rate of the subcontractor's status, the materials being the rest,
 * rounded to the penny as Trade Ready works it for the subcontractor; or why none can be taken.
 */
export function cisDeductionOf(bill: CisBill, labourGiven: unknown): CisDeduction | string {
	if (bill.paidOn !== null) return cisDeductionRefusals.alreadyPaid(bill.supplier);
	if (bill.registration === null) return cisDeductionRefusals.noStatus(bill.supplier);
	const labour = validateMoney('labour', labourGiven);
	const refusal = labourRefusal(labour, bill.amountBeforeVat);
	if (refusal !== null) return refusal;
	const { deductionStatus } = bill.registration;
	const deductionRate = cisDeductionRates[deductionStatus];
	const labourAmount = labour as number;
	const deduction = roundToPence(labourAmount * deductionRate);
	return { labour: labourAmount, materials: differenceOf(bill.amountBeforeVat, labourAmount), deductionStatus, deductionRate, deduction };
}
