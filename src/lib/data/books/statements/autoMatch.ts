import type { SupplierBill } from '$lib/data/books/suppliers/supplierRegister';
import type { StatementLineInput } from './statementLines';
import { invoiceLine } from './statementRules';

const referenceKey = (reference: string) => reference.trim().toLowerCase();

function billFor(line: StatementLineInput, bills: SupplierBill[]): SupplierBill | undefined {
	const hasReference = line.reference !== '';
	const byReference = bills.find((bill) => hasReference && referenceKey(bill.reference) === referenceKey(line.reference));
	return byReference ?? bills.find((bill) => bill.amount === line.amount);
}

/**
 * Each invoice line matched to a bill of the supplier's not matched already: by its reference, else by its amount.
 * Credits and payments are matched by a person, since which bill they are allocated to is theirs to say.
 */
export function autoMatchedBills(lines: StatementLineInput[], bills: SupplierBill[]): (string | null)[] {
	const taken = new Set<string>();
	return lines.map((line) => {
		if (line.kind !== invoiceLine) return null;
		const match = billFor(line, bills.filter((bill) => !taken.has(bill.expenseId)));
		if (match === undefined) return null;
		taken.add(match.expenseId);
		return match.expenseId;
	});
}
