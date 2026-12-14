import type { JournalLineInput } from './journalLine';
import { differenceOf } from './money';
import { creditOf, debitOf } from './postingSides';

/** A supplier's cost as it posts: the account it is coded to, perhaps within a cost centre, and the amount. */
export type ExpenseCost = { expenseAccountId: string; costCentreId: string | null; amount: number };

/**
 * The VAT on a cost that HMRC pays back and the account it is reclaimed on; under the construction reverse charge, also
 * the account the same VAT is owed to HMRC on, since the supplier charged none and the books pay it themselves.
 */
export type VatReclaimed = { accountId: string; amount: number; owedOnAccountId: string | null };

/**
 * Recording: the cost before its VAT is debited to its account, the VAT to the account it is reclaimed on, and the whole
 * cost credited to where it is settled from, the bank or trade creditors. Under the reverse charge the supplier is owed
 * the cost alone, so it is debited whole, and its VAT is both reclaimed and owed.
 */
export function recordedCostLines(cost: ExpenseCost, settledFromAccountId: string, reclaimed: VatReclaimed | null): JournalLineInput[] {
	const settled = creditOf(settledFromAccountId, cost.amount);
	if (reclaimed === null) return [debitOf(cost.expenseAccountId, cost.amount, cost.costCentreId), settled];
	const vatReclaimed = debitOf(reclaimed.accountId, reclaimed.amount);
	if (reclaimed.owedOnAccountId !== null) return reverseChargedCostLines(cost, vatReclaimed, settled, reclaimed.owedOnAccountId);
	const net = differenceOf(cost.amount, reclaimed.amount);
	return [debitOf(cost.expenseAccountId, net, cost.costCentreId), vatReclaimed, settled];
}

function reverseChargedCostLines(cost: ExpenseCost, vatReclaimed: JournalLineInput, settled: JournalLineInput, owedOnAccountId: string) {
	const wholeCost = debitOf(cost.expenseAccountId, cost.amount, cost.costCentreId);
	return [wholeCost, vatReclaimed, settled, creditOf(owedOnAccountId, vatReclaimed.debit)];
}

/** Paying what is owed: trade creditors fall by the amount, and it leaves the bank. */
export function costPaymentLines(creditorsAccountId: string, bankAccountId: string, amount: number): JournalLineInput[] {
	return [debitOf(creditorsAccountId, amount), creditOf(bankAccountId, amount)];
}

/** What a cost's journal is called: the supplier, and what it was for when the person said. */
export function costJournalDescription(expense: { supplier: string; description: string }): string {
	if (expense.description === '') return expense.supplier;
	return `${expense.supplier}: ${expense.description}`;
}
