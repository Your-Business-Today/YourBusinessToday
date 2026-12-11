import { roundToPence, sumMoney } from '$lib/data/books/money';
import { ageBandOf, ageBands, emptyBands, type AgeBand } from './ageBands';

/** One unpaid invoice as the aged debts show it: its number, when it was issued and due, what is owed and its band. */
export type DebtInvoice = { invoiceId: string; customerId: string; printedNumber: string; issueDate: string; dueDate: string; owed: number; band: AgeBand };

/** One customer's unpaid invoices, oldest due first, with what each band holds and what they owe in all. */
export type CustomerDebts = { customerId: string; customerName: string; invoices: DebtInvoice[]; bands: Record<AgeBand, number>; total: number };

/** Every customer who owes, the most owed first, with the bands and the total across them all, as at a day. */
export type AgedDebts = { asAt: string; customers: CustomerDebts[]; bands: Record<AgeBand, number>; total: number };

/** An unpaid invoice before it is aged. */
export type OwedInvoice = Omit<DebtInvoice, 'band'>;

function bandTotals(invoices: { band: AgeBand; owed: number }[]): Record<AgeBand, number> {
	const bands = emptyBands();
	invoices.forEach((invoice) => (bands[invoice.band] = roundToPence(bands[invoice.band] + invoice.owed)));
	return bands;
}

const byDueDay = (first: DebtInvoice, second: DebtInvoice) => first.dueDate.localeCompare(second.dueDate);

function customerDebtsOf(customerId: string, customerName: string, invoices: DebtInvoice[]): CustomerDebts {
	const own = invoices.filter((invoice) => invoice.customerId === customerId).sort(byDueDay);
	return { customerId, customerName, invoices: own, bands: bandTotals(own), total: sumMoney(own.map((invoice) => invoice.owed)) };
}

/** Every unpaid invoice aged by its due day on the day given, by customer, the most owed first. */
export function agedDebtsOf(owed: OwedInvoice[], customerNames: Map<string, string>, asAt: string): AgedDebts {
	const aged = owed.map((invoice) => ({ ...invoice, band: ageBandOf(invoice.dueDate, asAt) }));
	const customerIds = [...new Set(aged.map((invoice) => invoice.customerId))];
	const customers = customerIds.map((id) => customerDebtsOf(id, customerNames.get(id) ?? 'Unnamed customer', aged));
	const bands = bandTotals(aged);
	const total = sumMoney(ageBands.map((band) => bands[band]));
	return { asAt, customers: customers.sort((first, second) => second.total - first.total), bands, total };
}
