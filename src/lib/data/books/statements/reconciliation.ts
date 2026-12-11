import { differenceOf, sumMoney } from '$lib/data/books/money';
import type { SupplierBill } from '$lib/data/books/suppliers/supplierRegister';
import { debtAgeingOf, type DebtAgeing } from './debtAgeing';
import type { StatementLine, SupplierStatement } from './supplierStatement';
import { creditLine, invoiceLine } from './statementRules';

/** Where a statement and the books disagree, and how old the debt it shows is. */
export type Reconciliation = {
	missingFromBooks: StatementLine[];
	missingFromStatement: SupplierBill[];
	unallocatedCredits: StatementLine[];
	statementBalance: number;
	booksOwed: number;
	difference: number;
	ageing: DebtAgeing;
};

const isInvoice = (line: StatementLine) => line.kind === invoiceLine;
const isCredit = (line: StatementLine) => line.kind === creditLine;
const totalOf = (lines: StatementLine[]) => sumMoney(lines.map((line) => line.amount));

/** What the statement says is owed: its invoices less its credits and payments. */
function balanceOf(lines: StatementLine[]): number {
	const invoiced = totalOf(lines.filter(isInvoice));
	return differenceOf(invoiced, totalOf(lines.filter((line) => !isInvoice(line))));
}

/** The invoices still owed: those with no bill in the books, and those whose bill is not paid. */
function outstandingInvoices(lines: StatementLine[], bills: SupplierBill[]): StatementLine[] {
	const paid = new Set(bills.filter((bill) => bill.paidOn !== null).map((bill) => bill.expenseId));
	return lines.filter((line) => isInvoice(line) && !paid.has(line.expenseId ?? ''));
}

/** Sets the statement against the supplier's bills as the books hold them on its day. */
export function reconcile(statement: SupplierStatement, bills: SupplierBill[]): Reconciliation {
	const { lines, statementOn } = statement;
	const matched = new Set(lines.map((line) => line.expenseId).filter((id) => id !== null));
	const owedOnTheDay = bills.filter((bill) => bill.paidOn === null && bill.expenseDate <= statementOn);
	const statementBalance = balanceOf(lines);
	const booksOwed = sumMoney(owedOnTheDay.map((bill) => bill.amount));
	return {
		missingFromBooks: lines.filter((line) => isInvoice(line) && line.expenseId === null),
		missingFromStatement: owedOnTheDay.filter((bill) => !matched.has(bill.expenseId)),
		unallocatedCredits: lines.filter((line) => isCredit(line) && line.expenseId === null),
		statementBalance,
		booksOwed,
		difference: differenceOf(statementBalance, booksOwed),
		ageing: debtAgeingOf(outstandingInvoices(lines, bills), statementOn)
	};
}
