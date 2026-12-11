import { createHash } from 'node:crypto';
import type { BillDetails } from '$lib/data/books/suppliers/supplierRegister';
import type { Expense } from '$lib/server/books/expenses';

/** A fingerprint of the bill as it stands: who it is from, for what and how much, and what the bill itself says. */
export function billFingerprintOf(expense: Expense, bill: BillDetails): string {
	const { supplier, description, amount, expenseDate } = expense;
	const held = JSON.stringify([supplier, description, amount, expenseDate, bill.reference, bill.dueOn]);
	return createHash('sha256').update(held).digest('hex');
}
