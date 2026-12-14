import { differenceOf } from '$lib/data/books/money';
import type { Expense } from '$lib/server/books/expenses';

/** A bill's amount without the VAT on it, which is what CIS splits into labour and materials and what the return counts. */
export function amountBeforeVatOf(expense: Expense): number {
	const { amount, vat } = expense;
	return differenceOf(amount, vat.vatAmount);
}
