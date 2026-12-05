import { addDays } from '$lib/data/calendarDays';
import { daysBetween } from '$lib/data/days';
import { validateIsoDate } from './isoDate';
import type { InvoiceForMove } from './invoiceMoveRules';
import { InvoiceStatuses } from './invoiceStatuses';
import { describeMonth, monthOfDay, type MonthKey } from './monthKey';

/** What a new date asks of an invoice: how it stands, its dates, and whether its email ever went to the customer. */
export type InvoiceForRedate = InvoiceForMove & { issueDate: string; dueDate: string; hasBeenEmailed: boolean };

/** The dates an invoice moves to: the day it is dated, and the day it falls due the same number of days after. */
export type InvoiceNewDates = { issueDate: string; dueDate: string };

/** The longest name kept of whoever changed an invoice's date, as books_invoice_date_changes holds it (migration 0328). */
export const changedByNameLimit = 254;

const nothing = 0;

/** Why the invoice cannot be given a new date at all, or null when it is issued, never emailed and has no payment. */
export function redateStandingRefusal(invoice: InvoiceForRedate): string | null {
	const known = `Invoice ${invoice.printedNumber}`;
	if (invoice.status !== InvoiceStatuses.issued) return `${known} is ${invoice.status}; only an issued invoice is given a new date.`;
	if (invoice.paymentCount > nothing) return `${known} has a payment recorded against it, so its date stays as it is.`;
	if (!invoice.hasBeenEmailed) return null;
	return `${known} has been emailed to the customer, so its date stays as it is; void it and raise it again on the right date.`;
}

/** The new date as given, or why it cannot be one: a real day, other than the one the invoice is dated now. */
export function validateNewIssueDate(invoice: InvoiceForRedate, candidate: unknown): string | null {
	const dateRefusal = validateIsoDate('newIssueDate', candidate);
	if (dateRefusal !== null) return dateRefusal;
	if (candidate !== invoice.issueDate) return null;
	return `newIssueDate ${candidate} is the day invoice ${invoice.printedNumber} is dated already.`;
}

/** Why the invoice cannot move from its date to the new one while the books are closed to that month, or null. */
export function closedMonthRefusal(invoice: InvoiceForRedate, newIssueDate: string, closedTo: MonthKey | null): string | null {
	if (closedTo === null) return null;
	const closed = `The books are closed to ${describeMonth(closedTo)}`;
	const currentMonth = monthOfDay(invoice.issueDate);
	if (currentMonth <= closedTo) return `${closed}, and invoice ${invoice.printedNumber} is dated in ${describeMonth(currentMonth)}, so its date stays as it is.`;
	const newMonth = monthOfDay(newIssueDate);
	if (newMonth <= closedTo) return `${closed}, so invoice ${invoice.printedNumber} cannot be dated in ${describeMonth(newMonth)}.`;
	return null;
}

/** Why the invoice cannot be given this new date, or null when it can: the first refusal its standing, the date or a closed month gives. */
export function redateRefusal(invoice: InvoiceForRedate, newIssueDate: unknown, closedTo: MonthKey | null): string | null {
	const refusals = [
		() => redateStandingRefusal(invoice),
		() => validateNewIssueDate(invoice, newIssueDate),
		() => closedMonthRefusal(invoice, newIssueDate as string, closedTo)
	];
	for (const refusal of refusals) {
		const reason = refusal();
		if (reason !== null) return reason;
	}
	return null;
}

/** The invoice's dates once it is dated on the new day: it falls due the same number of days later as before. */
export function redatedDates(invoice: InvoiceForRedate, newIssueDate: string): InvoiceNewDates {
	const shift = daysBetween(invoice.issueDate, newIssueDate);
	return { issueDate: newIssueDate, dueDate: addDays(invoice.dueDate, shift) };
}
