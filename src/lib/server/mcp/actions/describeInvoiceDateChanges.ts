import { formatBritishDate, formatUkDayAndTime } from '$lib/data/britishDate';
import type { InvoiceDateChange } from '$lib/server/books/invoiceDateChanges';

/** Every change of the invoice's date, the earliest first, each with the dates before and after and who made it when, or no lines. */
export function describeDateChanges(changes: InvoiceDateChange[]): string[] {
	if (changes.length === 0) return [];
	return ['Date changed (kept in its history, never printed):', ...changes.map(describeDateChange)];
}

function describeDateChange(change: InvoiceDateChange): string {
	const dated = `dated ${formatBritishDate(change.previousIssueDate)} to ${formatBritishDate(change.newIssueDate)}`;
	const due = `due ${formatBritishDate(change.previousDueDate)} to ${formatBritishDate(change.newDueDate)}`;
	return `- ${formatUkDayAndTime(change.changedAt)} by ${change.changedByName}: ${dated}, ${due}`;
}
