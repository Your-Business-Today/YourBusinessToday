import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '$lib/data/books/money';
import type { SupplierBill } from '$lib/data/books/suppliers/supplierRegister';
import type { Reconciliation } from './reconciliation';
import type { StatementLine, StatementSummary, SupplierStatement } from './supplierStatement';
import { statementLineKindLabels } from './statementRules';

const money = formatPoundsAndPence;

const lineWords = (line: StatementLine) =>
	`- ${formatBritishDate(line.lineOn)} ${statementLineKindLabels[line.kind]} ${line.reference || '(no ref)'}, ${money(line.amount)} [lineId ${line.id}]`;

const billWords = (bill: SupplierBill) => `- ${formatBritishDate(bill.expenseDate)} ${bill.reference || bill.description}, ${money(bill.amount)} [expenseId ${bill.expenseId}]`;

function section(heading: string, items: string[]): string[] {
	if (items.length === 0) return [`${heading}: none.`];
	return [`${heading}:`, ...items];
}

/** The statement set against the books, as the connector answers it. */
export function describeReconciliation(supplierName: string, statement: SupplierStatement, found: Reconciliation): string {
	const { ageing } = found;
	const heading = `${supplierName}'s statement as at ${formatBritishDate(statement.statementOn)}, filed by ${statement.filedByName}:`;
	const balances = `It says ${money(found.statementBalance)} is owed; the books say ${money(found.booksOwed)}, a difference of ${money(found.difference)}.`;
	const aged = `Outstanding by age: ${money(ageing.current)} within 30 days, ${money(ageing.over30)} 31 to 60, ${money(ageing.over60)} 61 to 90, ${money(ageing.over90)} older.`;
	return [
		heading,
		balances,
		aged,
		...section('On the statement but no bill in the books', found.missingFromBooks.map(lineWords)),
		...section('Bills owed in the books but not on the statement', found.missingFromStatement.map(billWords)),
		...section('Credits not yet allocated to a bill', found.unallocatedCredits.map(lineWords))
	].join('\n');
}

const summaryWords = (summary: StatementSummary) =>
	`- As at ${formatBritishDate(summary.statementOn)}, ${summary.lineCount} line(s), filed by ${summary.filedByName} on ${formatUkDateTime(summary.filedAt)} [statementId ${summary.id}]`;

/** A supplier's statements, the latest first. */
export function describeStatements(supplierName: string, summaries: StatementSummary[]): string {
	if (summaries.length === 0) return `No statement from ${supplierName} is filed yet.`;
	return [`${supplierName}'s statements, the latest first:`, ...summaries.map(summaryWords)].join('\n');
}
