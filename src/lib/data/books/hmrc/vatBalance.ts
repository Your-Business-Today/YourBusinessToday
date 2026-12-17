/** A charge HMRC holds against the company's VAT: the period it is for, what it was, what is still owed and when. */
export type VatLiability = {
	periodFrom: string;
	periodTo: string;
	chargeType: string;
	originalAmount: number;
	outstandingAmount: number | null;
	dueOn: string | null;
};

/** A payment HMRC has received towards the company's VAT. */
export type VatPayment = { amount: number; receivedOn: string | null };

/** What HMRC says the company owes and has paid for its VAT over the last year, as books_vat_liabilities and books_vat_payments keep it (migration 0500). */
export type VatBalances = { liabilities: VatLiability[]; payments: VatPayment[] };

export const vatBalanceLimits = { longestChargeType: 100, largestAmount: 9999999999999.99 } as const;

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

export type HmrcLiability = { taxPeriod?: { from?: unknown; to?: unknown }; type?: unknown; originalAmount?: unknown; outstandingAmount?: unknown; due?: unknown };
export type HmrcPayment = { amount?: unknown; received?: unknown };

/** The liability HMRC gave, or why it cannot be kept. */
export function vatLiabilityFromHmrc(given: HmrcLiability): VatLiability | string {
	const { taxPeriod = {} } = given;
	const periodFrom = dateOrNull(taxPeriod.from);
	const periodTo = dateOrNull(taxPeriod.to);
	if (periodFrom === null || periodTo === null) return 'HMRC gave a liability without the tax period it is for.';
	const chargeType = typeof given.type === 'string' ? given.type : '';
	const isChargeTypeKept = chargeType.length > 0 && chargeType.length <= vatBalanceLimits.longestChargeType;
	if (!isChargeTypeKept) return `HMRC gave a liability whose type is not 1 to ${vatBalanceLimits.longestChargeType} characters.`;
	if (!isAmount(given.originalAmount)) return `HMRC gave a liability for ${periodFrom} to ${periodTo} without its amount.`;
	const outstandingAmount = isAmount(given.outstandingAmount) ? given.outstandingAmount : null;
	return { periodFrom, periodTo, chargeType, originalAmount: given.originalAmount, outstandingAmount, dueOn: dateOrNull(given.due) };
}

/** The payment HMRC gave, or why it cannot be kept. */
export function vatPaymentFromHmrc(given: HmrcPayment): VatPayment | string {
	if (!isAmount(given.amount)) return 'HMRC gave a payment without its amount.';
	return { amount: given.amount, receivedOn: dateOrNull(given.received) };
}

function isAmount(value: unknown): value is number {
	return typeof value === 'number' && Math.abs(value) <= vatBalanceLimits.largestAmount;
}

function dateOrNull(value: unknown): string | null {
	return typeof value === 'string' && isoDate.test(value) ? value : null;
}
