import { isInvoiceOutstanding } from '../invoiceStatuses';
import { formatPoundsAndPence } from '../money';
import type { BillingChoice } from '../organisationBilling';
import type { InvoiceRow } from '../page/invoiceRows';

/** The issued invoices a payment in may settle, each by its number, its customer and what it still owes. */
export function unpaidInvoiceChoicesOf(invoices: InvoiceRow[]): BillingChoice[] {
	const unpaid = invoices.filter((invoice) => isInvoiceOutstanding(invoice.status));
	return unpaid.map((invoice) => ({ id: invoice.id, label: `${invoice.number}, ${invoice.customer}, ${formatPoundsAndPence(invoice.owed)} owed` }));
}
