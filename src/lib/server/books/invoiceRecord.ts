import type { InvoiceHeading } from '$lib/data/books/invoiceDraftRules';
import type { InvoiceLineInput } from '$lib/data/books/invoiceLineRules';
import type { InvoiceStatus } from '$lib/data/books/invoiceStatuses';

/** An invoice as its organisation's books hold it, numbered and in a status, without its lines. */
export type InvoiceHeader = InvoiceHeading & { id: string; invoiceNumber: number; status: InvoiceStatus };

/** One line of an invoice as kept, with what it comes to: quantity times unit price before VAT, its VAT, and both together. */
export type InvoiceLine = InvoiceLineInput & { id: string; amount: number; vat: number; gross: number };

export type InvoiceHeaderRow = {
	id: string;
	customer_id: string;
	invoice_number: number;
	status: InvoiceStatus;
	issue_date: string;
	due_date: string;
	reference: string;
	notes: string;
};

export const invoicesTable = 'books_invoices';

export const invoiceLinesTable = 'books_invoice_lines';

export const invoiceHeaderColumns = 'id, customer_id, invoice_number, status, issue_date, due_date, reference, notes';

/** Each heading's column in books_invoices (migration 0151), stated once for reading and writing. */
const invoiceHeadingColumns: Record<keyof InvoiceHeading, string> = {
	customerId: 'customer_id',
	issueDate: 'issue_date',
	dueDate: 'due_date',
	reference: 'reference',
	notes: 'notes'
};

/** The columns of the headings given, and none of the ones left out. */
export function toInvoiceHeadingColumns(heading: Partial<InvoiceHeading>): Record<string, unknown> {
	const given = Object.entries(heading).filter(([name, value]) => name in invoiceHeadingColumns && value !== undefined);
	return Object.fromEntries(given.map(([name, value]) => [invoiceHeadingColumns[name as keyof InvoiceHeading], value]));
}

export function fromInvoiceHeaderRow(row: InvoiceHeaderRow): InvoiceHeader {
	return {
		id: row.id,
		customerId: row.customer_id,
		invoiceNumber: row.invoice_number,
		status: row.status,
		issueDate: row.issue_date,
		dueDate: row.due_date,
		reference: row.reference,
		notes: row.notes
	};
}
