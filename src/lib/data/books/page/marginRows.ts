import { formatBritishDate } from '$lib/data/britishDate';
import type { MarginLine, MarginReport } from '../margins/margins';
import { booksInvoicePathOf } from './booksPaths';

/** A line of a margin table: what it is, a word on it, the page it opens when it has one, and its margin. */
export type MarginRow = MarginLine & { key: string; name: string; detail: string; href: string | null };

/** The report's three tables, each least profitable first. */
export type MarginTables = { customers: MarginRow[]; costCentres: MarginRow[]; invoices: MarginRow[] };

const plural = (count: number) => (count === 1 ? '' : 's');

export function marginTablesOf(organisationId: string, report: MarginReport): MarginTables {
	return {
		customers: report.customers.map((customer) => ({ ...customer, key: customer.customerId, name: customer.customerName, detail: `${customer.invoiceCount} invoice${plural(customer.invoiceCount)}`, href: null })),
		costCentres: report.costCentres.map((centre) => ({ ...centre, key: centre.costCentreId ?? 'none', name: centre.costCentreName, detail: '', href: null })),
		invoices: report.invoices.map((invoice) => ({
			...invoice,
			key: invoice.invoiceId,
			name: invoice.printedNumber,
			detail: `${invoice.customerName}, ${formatBritishDate(invoice.issueDate)}`,
			href: booksInvoicePathOf(organisationId, invoice.invoiceId)
		}))
	};
}
