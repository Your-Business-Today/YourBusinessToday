import { formatPoundsAndPence } from '$lib/data/books/money';
import { formatBritishDate } from '$lib/data/britishDate';
import { describeBillStanding } from './describeBillStanding';
import type { Payable } from './payable';

function dueWords(payable: Payable): string {
	if (payable.dueOn === null) return 'no due day kept';
	const due = `due ${formatBritishDate(payable.dueOn)}`;
	return payable.isOverdue ? `OVERDUE, ${due}` : due;
}

function payableLine(payable: Payable): string {
	const reference = payable.reference === '' ? '' : ` (ref ${payable.reference})`;
	const bill = `${payable.supplier}${reference}: ${payable.description}, ${formatPoundsAndPence(payable.amount)}`;
	return `- ${bill}; ${dueWords(payable)}. ${describeBillStanding(payable.standing)} [expenseId ${payable.expenseId}]`;
}

/** The organisation's unpaid bills, soonest due first, as the connector answers them. */
export function describePayables(organisationName: string, payables: Payable[]): string {
	if (payables.length === 0) return `${organisationName} owes no supplier anything: every cost in its books is paid.`;
	const overdueCount = payables.filter((payable) => payable.isOverdue).length;
	const heading = `${organisationName}'s unpaid bills, soonest due first (${payables.length}, ${overdueCount} overdue):`;
	return [heading, ...payables.map(payableLine)].join('\n');
}
