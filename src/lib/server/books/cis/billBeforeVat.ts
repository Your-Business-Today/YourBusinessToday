import { differenceOf } from '$lib/data/books/money';
import type { CostVat } from '$lib/data/books/costVat/costVat';
import type { Expense } from '$lib/server/books/expenses';

const reverseChargeRatePrefix = 'reverse_';

function isReverseCharged(vat: CostVat): boolean {
	return String(vat.vatRate).startsWith(reverseChargeRatePrefix);
}

/**
 * A bill's amount without the VAT on it, which is what CIS splits into labour and materials and what the return counts.
 * A reverse-charged bill's amount has no VAT in it, as the books account for that VAT themselves.
 */
export function amountBeforeVatOf(expense: Expense): number {
	const { amount, vat } = expense;
	if (isReverseCharged(vat)) return amount;
	return differenceOf(amount, vat.vatAmount);
}
