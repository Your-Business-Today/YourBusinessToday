import type { JournalLineInput } from '$lib/data/books/journalLine';
import { differenceOf } from '$lib/data/books/money';
import { creditOf, debitOf } from '$lib/data/books/postingSides';

/** The accounts a subcontractor's payment posts to: what is owed to suppliers, the bank and the CIS owed to HMRC. */
export type CisPaymentAccounts = { creditorsAccountId: string; bankAccountId: string; cisOwedAccountId: string };

/**
 * Paying a subcontractor's bill with CIS taken: trade creditors fall by the whole bill, the subcontractor is paid the
 * rest from the bank, and the deduction is owed to HMRC until it is paid over with the month's return.
 */
export function cisPaymentLines(accounts: CisPaymentAccounts, amount: number, deduction: number): JournalLineInput[] {
	return [
		debitOf(accounts.creditorsAccountId, amount),
		creditOf(accounts.bankAccountId, differenceOf(amount, deduction)),
		creditOf(accounts.cisOwedAccountId, deduction)
	];
}
