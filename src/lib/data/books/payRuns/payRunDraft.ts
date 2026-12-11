import { differenceOf, sumMoney } from '$lib/data/books/money';
import { isClearedToPay } from '$lib/data/books/payables/billStanding';
import type { Payable } from '$lib/data/books/payables/payable';
import { supplierNameKey } from '$lib/data/books/suppliers/supplierRegister';

/** One bill as a run pays it: whose, for what, the supplier's reference, when it falls due and how much. */
export type PayRunBill = { expenseId: string; payee: string; description: string; reference: string; dueOn: string | null; amount: number };

/** One payee's approved bills due by the run's day, ticked or not as one. */
export type PayeeDue = { payee: string; bills: PayRunBill[]; billCount: number; total: number };

/** Everything a run on a day could pay: each payee with its approved bills due by then and not already in a run. */
export type PayRunDraft = { payOn: string; payees: PayeeDue[]; total: number };

/** What a run pays and what is left to pay of everything due by its day. */
export type RunningTotals = { paid: number; leftToPay: number };

/** A bill with no due day falls due on the day it came in. */
const dueDayOf = (payable: Payable) => payable.dueOn ?? payable.expenseDate;

const billOf = (payable: Payable): PayRunBill => ({
	expenseId: payable.expenseId,
	payee: payable.supplier,
	description: payable.description,
	reference: payable.reference,
	dueOn: payable.dueOn,
	amount: payable.amount
});

function addToPayee(grouped: Map<string, PayRunBill[]>, bill: PayRunBill): void {
	const key = supplierNameKey(bill.payee);
	grouped.set(key, [...(grouped.get(key) ?? []), bill]);
}

function payeeDueOf(bills: PayRunBill[]): PayeeDue {
	const [first] = bills;
	return { payee: first.payee, bills, billCount: bills.length, total: sumMoney(bills.map((bill) => bill.amount)) };
}

function payeesOf(bills: PayRunBill[]): PayeeDue[] {
	const grouped = new Map<string, PayRunBill[]>();
	bills.forEach((bill) => addToPayee(grouped, bill));
	return [...grouped.values()].map(payeeDueOf);
}

/** The approved bills due by the day, not already in a run, by payee in the order the list gives them. */
export function payRunDraftOf(payables: Payable[], payOn: string, inRuns: Set<string>): PayRunDraft {
	const payable = payables.filter((bill) => isClearedToPay(bill.standing) && dueDayOf(bill) <= payOn && !inRuns.has(bill.expenseId));
	const payees = payeesOf(payable.map(billOf));
	return { payOn, payees, total: sumMoney(payees.map((due) => due.total)) };
}

/** Whether the payee, by name, is one the run ticks. */
export function isTicked(payee: string, ticked: string[]): boolean {
	return ticked.map(supplierNameKey).includes(supplierNameKey(payee));
}

/** What the ticked payees are paid, and what is left to pay of everything due by the day. */
export function runningTotalsOf(draft: PayRunDraft, ticked: string[]): RunningTotals {
	const paid = sumMoney(draft.payees.filter((due) => isTicked(due.payee, ticked)).map((due) => due.total));
	return { paid, leftToPay: differenceOf(draft.total, paid) };
}
