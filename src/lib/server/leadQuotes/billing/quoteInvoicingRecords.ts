import type { SupabaseClient } from '@supabase/supabase-js';
import type { InvoiceQuoteSource, QuoteInvoicing } from '$lib/data/quotes/quoteInvoicing';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const quoteInvoicingTable = 'lead_quote_invoicings';
export const quoteScheduleTable = 'lead_quote_billing_schedules';

const invoicingColumns =
	'raised_at, books_invoices (id, invoice_number), lead_quote_billing_schedules (books_billing_schedules (id, title))';

type ScheduleRow = { books_billing_schedules: { id: string; title: string } | null };
type InvoicingRow = { raised_at: string; books_invoices: { id: string; invoice_number: number } | null; lead_quote_billing_schedules: ScheduleRow[] };

function parseQuoteInvoicing(row: InvoicingRow): QuoteInvoicing {
	const { raised_at: raisedAt, books_invoices: invoice, lead_quote_billing_schedules: scheduleRows } = row;
	const schedules = scheduleRows.flatMap(({ books_billing_schedules: schedule }) => (schedule === null ? [] : [schedule]));
	if (invoice === null) return { invoiceId: null, invoiceNumber: null, schedules, raisedAt };
	return { invoiceId: invoice.id, invoiceNumber: invoice.invoice_number, schedules, raisedAt };
}

/** What a version raised, or null when it has raised nothing yet. */
export async function findQuoteInvoicing(supabase: SupabaseClient, leadQuoteId: string): Promise<QuoteInvoicing | null> {
	const { data, error } = await supabase.from(quoteInvoicingTable).select(invoicingColumns).eq('lead_quote_id', leadQuoteId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error !== null) throw error;
	return data === null ? null : parseQuoteInvoicing(data as unknown as InvoicingRow);
}

/** Whether a claim holds nothing raised yet: no invoice and no schedule. */
export function isNothingRaised(invoicing: QuoteInvoicing | null): boolean {
	if (invoicing === null) return true;
	const { invoiceId, schedules } = invoicing;
	return invoiceId === null && schedules.length === 0;
}

type SourceRow = { lead_quotes: { version: number; clients: { id: string; name: string } | null } | null };

/** The quote an invoice of the organisation's was raised from, or null when it was not raised from one. */
export async function findInvoiceQuoteSource(supabase: SupabaseClient, organisationId: string, invoiceId: string): Promise<InvoiceQuoteSource | null> {
	const { data, error } = await supabase
		.from(quoteInvoicingTable)
		.select('lead_quotes (version, clients (id, name))')
		.eq('organisation_id', organisationId)
		.eq('invoice_id', invoiceId)
		.maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error !== null) throw error;
	const quote = data === null ? null : (data as unknown as SourceRow).lead_quotes;
	if (quote === null || quote.clients === null) return null;
	const { version, clients: client } = quote;
	return { clientId: client.id, companyName: client.name, version };
}
