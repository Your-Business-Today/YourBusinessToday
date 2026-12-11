import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '$lib/data/books/money';
import { ageBandLabels, ageBands, type AgeBand } from './ageBands';
import type { AgedDebts, CustomerDebts, DebtInvoice } from './agedDebts';

const bandWords = (bands: Record<AgeBand, number>) => ageBands.map((band) => `${ageBandLabels[band]} ${formatPoundsAndPence(bands[band])}`).join('; ');

const customerWords = (debts: CustomerDebts) => `- ${debts.customerName}: ${formatPoundsAndPence(debts.total)} (${bandWords(debts.bands)}) [customerId ${debts.customerId}]`;

/** Every customer who owes, by age band, as the connector answers it. */
export function describeAgedDebts(organisationName: string, aged: AgedDebts): string {
	const { customers } = aged;
	const day = formatBritishDate(aged.asAt);
	if (customers.length === 0) return `No customer owes ${organisationName} anything as at ${day}.`;
	const heading = `What customers owe ${organisationName} as at ${day}: ${formatPoundsAndPence(aged.total)} (${bandWords(aged.bands)}).`;
	return [heading, ...customers.map(customerWords)].join('\n');
}

const invoiceWords = (invoice: DebtInvoice) =>
	`- ${invoice.printedNumber}, due ${formatBritishDate(invoice.dueDate)}: ${formatPoundsAndPence(invoice.owed)} owed (${ageBandLabels[invoice.band]})`;

/** One customer's unpaid invoices by age, with where its statement downloads. */
export function describeCustomerDebts(debts: CustomerDebts, statementAddress: string): string {
	const heading = `${debts.customerName} owes ${formatPoundsAndPence(debts.total)} (${bandWords(debts.bands)}):`;
	return [heading, ...debts.invoices.map(invoiceWords), `Their statement downloads as a PDF at ${statementAddress}`].join('\n');
}
