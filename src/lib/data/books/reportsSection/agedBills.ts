import { agedDebtsOf, type AgedDebts, type OwedInvoice } from '../agedDebts/agedDebts';
import type { Payable } from '../payables/payable';
import { supplierNameKey } from '../suppliers/supplierRegister';

function owedBillOf(payable: Payable): OwedInvoice {
	const { expenseId, supplier, reference, expenseDate, dueOn, amount } = payable;
	return { invoiceId: expenseId, customerId: supplierNameKey(supplier), printedNumber: reference, issueDate: expenseDate, dueDate: dueOn ?? expenseDate, owed: amount };
}

/** Every unpaid bill aged by its due day, or the day it came in when it has none, by supplier, the most owed first. */
export function agedBillsOf(payables: Payable[], asAt: string): AgedDebts {
	const owed = payables.map(owedBillOf);
	const firstNamesLast = payables.map(({ supplier }): [string, string] => [supplierNameKey(supplier), supplier]).reverse();
	const names = new Map(firstNamesLast);
	return agedDebtsOf(owed, names, asAt);
}
