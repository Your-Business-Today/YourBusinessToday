import type { SupabaseClient } from '@supabase/supabase-js';
import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { invoicedOutsideJewel, type IssuedInvoice, type IssuedInvoiceLine } from '$lib/data/salesScoreboard/invoicedOutsideJewel';
import { customersTable } from '$lib/server/books/customerRecord';
import { invoiceLinesTable, invoicesTable } from '$lib/server/books/invoiceRecord';
import type { ScoreboardWeek } from '$lib/data/salesScoreboard/scoreboardWeek';
import type { WeekAndToDate } from '$lib/data/salesScoreboard/salesScoreboard';

const issuedStatuses = [InvoiceStatuses.issued, InvoiceStatuses.paid];
const nothingInvoiced: WeekAndToDate = { week: 0, toDate: 0 };

type InvoiceRow = { id: string; issue_date: string; customer_id: string };

async function readInvoicesOf(supabase: SupabaseClient, organisationId: string, week: ScoreboardWeek): Promise<InvoiceRow[]> {
	const { data, error } = await supabase.from(invoicesTable).select('id, issue_date, customer_id').eq('organisation_id', organisationId).in('status', issuedStatuses).lte('issue_date', week.sunday);
	if (error) throw error;
	return data as InvoiceRow[];
}

async function readCustomerNamesOf(supabase: SupabaseClient, organisationId: string): Promise<Map<string, string>> {
	const { data, error } = await supabase.from(customersTable).select('id, name').eq('organisation_id', organisationId);
	if (error) throw error;
	return new Map((data as { id: string; name: string }[]).map((customer) => [customer.id, customer.name]));
}

async function readLines(supabase: SupabaseClient, organisationId: string, invoiceIds: string[]): Promise<IssuedInvoiceLine[]> {
	if (invoiceIds.length === 0) return [];
	const { data, error } = await supabase.from(invoiceLinesTable).select('invoice_id, quantity, unit_price').eq('organisation_id', organisationId).in('invoice_id', invoiceIds);
	if (error) throw error;
	const rows = data as { invoice_id: string; quantity: number | string; unit_price: number | string }[];
	return rows.map((row) => ({ invoiceId: row.invoice_id, quantity: Number(row.quantity), unitPrice: Number(row.unit_price) }));
}

/** The money YBT's own books show invoiced outside Jewel, in the week and up to its end; nothing until YBT's organisation is found. */
export async function readInvoicedOutsideJewel(supabase: SupabaseClient, organisationId: string | null, week: ScoreboardWeek): Promise<WeekAndToDate> {
	if (organisationId === null) return nothingInvoiced;
	const [rows, customerNames] = await Promise.all([readInvoicesOf(supabase, organisationId, week), readCustomerNamesOf(supabase, organisationId)]);
	const invoices: IssuedInvoice[] = rows.map((row) => ({ id: row.id, issueDate: row.issue_date, customerName: customerNames.get(row.customer_id) ?? '' }));
	const lines = await readLines(supabase, organisationId, invoices.map((invoice) => invoice.id));
	return invoicedOutsideJewel(invoices, lines, week);
}
