import type { SupabaseClient } from '@supabase/supabase-js';
import type { InvoiceToMap } from '$lib/data/books/costMapping/costMapping';
import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { findCustomers } from '$lib/server/books/customers';
import { invoiceNumberAsPrinted } from '$lib/server/books/invoiceNamings';
import { findInvoiceSummaries } from '$lib/server/books/invoices';
import { findInvoicePrefix } from '$lib/server/books/chases/invoicePrefix';

const everyInvoice = { customerId: null, status: null };


/** Every invoice of the organisation that is not void, newest number first, by its id. */
export async function findInvoicesToMap(supabase: SupabaseClient, organisationId: string): Promise<Map<string, InvoiceToMap>> {
	const [invoices, customers, invoicePrefix] = await Promise.all([
		findInvoiceSummaries(supabase, organisationId, everyInvoice),
		findCustomers(supabase, organisationId),
		findInvoicePrefix(supabase, organisationId)
	]);
	const names = new Map(customers.map((customer) => [customer.id, customer.name]));
	const live = invoices.filter((invoice) => invoice.status !== InvoiceStatuses.void);
	return new Map(live.map(({ id, invoiceNumber, customerId, issueDate, total }) => [id, {
		invoiceId: id,
		printedNumber: invoiceNumberAsPrinted({ invoicePrefix }, invoiceNumber),
		customerName: names.get(customerId) ?? '',
		issueDate,
		total
	}]));
}
