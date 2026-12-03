import { invoiceLineTotal } from '$lib/data/books/customerBalance';
import { sumMoney } from '$lib/data/books/money';
import type { ScoreboardWeek } from './scoreboardWeek';
import type { WeekAndToDate } from './salesScoreboard';

/** An invoice YBT issued, as the scoreboard counts it: the day it is dated and who it was to. */
export type IssuedInvoice = { id: string; issueDate: string; customerName: string };

export type IssuedInvoiceLine = { invoiceId: string; quantity: number; unitPrice: number };

const jewelGroupMark = 'jewel';

/** A customer in the Jewel group, whose work YBT had before the pipeline, so its invoices are not won by sales. */
export function isJewelCustomer(customerName: string): boolean {
	return customerName.toLowerCase().includes(jewelGroupMark);
}

function totalOf(invoices: IssuedInvoice[], lines: IssuedInvoiceLine[]): number {
	const invoiceIds = new Set(invoices.map((invoice) => invoice.id));
	const linesCounted = lines.filter((line) => invoiceIds.has(line.invoiceId));
	return sumMoney(linesCounted.map((line) => invoiceLineTotal(line.quantity, line.unitPrice)));
}

/** The money invoiced to anyone outside Jewel in the week, and up to the end of it, before VAT. */
export function invoicedOutsideJewel(invoices: IssuedInvoice[], lines: IssuedInvoiceLine[], week: ScoreboardWeek): WeekAndToDate {
	const outsideJewel = invoices.filter((invoice) => !isJewelCustomer(invoice.customerName) && invoice.issueDate <= week.sunday);
	const inTheWeek = outsideJewel.filter((invoice) => invoice.issueDate >= week.monday);
	return { week: totalOf(inTheWeek, lines), toDate: totalOf(outsideJewel, lines) };
}
