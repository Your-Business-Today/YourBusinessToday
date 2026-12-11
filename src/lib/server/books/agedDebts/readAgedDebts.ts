import type { SupabaseClient } from '@supabase/supabase-js';
import { agedDebtsOf, type AgedDebts, type OwedInvoice } from '$lib/data/books/agedDebts/agedDebts';
import { invoiceSettingDefaults } from '$lib/data/books/booksSettings';
import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { differenceOf } from '$lib/data/books/money';
import { ukClockAt } from '$lib/data/ukClock';
import { findBooksSettings } from '$lib/server/books/booksSettings';
import { findCustomers } from '$lib/server/books/customers';
import { invoiceNumberAsPrinted } from '$lib/server/books/invoiceNamings';
import { findInvoiceSummaries, type InvoiceSummary } from '$lib/server/books/invoices';

const issuedOnly = { customerId: null, status: InvoiceStatuses.issued };

function owedOf(invoice: InvoiceSummary, invoicePrefix: string): OwedInvoice {
	const { id, customerId, invoiceNumber, issueDate, dueDate, total, amountPaid } = invoice;
	return { invoiceId: id, customerId, printedNumber: invoiceNumberAsPrinted({ invoicePrefix }, invoiceNumber), issueDate, dueDate, owed: differenceOf(total, amountPaid) };
}

/** Every issued invoice still owed, aged by its due day as at today on a UK clock, by customer. */
export async function readAgedDebts(supabase: SupabaseClient, organisationId: string): Promise<AgedDebts> {
	const [invoices, customers, settings] = await Promise.all([
		findInvoiceSummaries(supabase, organisationId, issuedOnly),
		findCustomers(supabase, organisationId),
		findBooksSettings(supabase, organisationId)
	]);
	const invoicePrefix = settings?.invoicePrefix ?? invoiceSettingDefaults.invoicePrefix;
	const owed = invoices.map((invoice) => owedOf(invoice, invoicePrefix)).filter((invoice) => invoice.owed > 0);
	const names = new Map(customers.map((customer) => [customer.id, customer.name]));
	return agedDebtsOf(owed, names, ukClockAt(new Date()).date);
}
