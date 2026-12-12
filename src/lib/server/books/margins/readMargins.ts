import type { SupabaseClient } from '@supabase/supabase-js';
import { buildMargins, type InvoiceEarned } from '$lib/data/books/margins/buildMargins';
import type { MarginReport } from '$lib/data/books/margins/margins';
import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { sumMoney } from '$lib/data/books/money';
import { booksPagePeriod } from '$lib/data/books/page/booksPagePeriod';
import type { AskedPeriod } from '$lib/data/books/page/booksPeriodQuery';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { findCostCentres } from '$lib/server/books/costCentres';
import { findAllocations } from '$lib/server/books/costMapping/allocationRecords';
import { findInvoicesToMap } from '$lib/server/books/costMapping/invoicesToMap';
import { findFinancialYear } from '$lib/server/books/financialYear';
import { invoiceLinesTable } from '$lib/server/books/invoiceRecord';
import { fromInvoiceLineRow, invoiceLineColumns, type InvoiceLineRow } from '$lib/server/books/invoiceLineRecord';
import { findInvoiceSummaries } from '$lib/server/books/invoices';

const earningStatuses: string[] = [InvoiceStatuses.issued, InvoiceStatuses.paid];
const everyInvoice = { customerId: null, status: null };

async function findLinesByInvoice(supabase: SupabaseClient, organisationId: string, invoiceIds: string[]): Promise<Map<string, InvoiceEarned['lines']>> {
	if (invoiceIds.length === 0) return new Map();
	const { data, error } = await supabase.from(invoiceLinesTable).select(`invoice_id, ${invoiceLineColumns}`).eq('organisation_id', organisationId).in('invoice_id', invoiceIds);
	if (error !== null) throw error;
	const rows = data as unknown as (InvoiceLineRow & { invoice_id: string })[];
	const linesOf = (invoiceId: string) => rows.filter((row) => row.invoice_id === invoiceId).map(fromInvoiceLineRow).map(({ costCentreId, amount }) => ({ costCentreId, amount }));
	return new Map(invoiceIds.map((invoiceId) => [invoiceId, linesOf(invoiceId)]));
}

function costsByInvoiceOf(allocations: { invoiceId: string; amount: number }[]): Map<string, number> {
	const invoiceIds = [...new Set(allocations.map((allocation) => allocation.invoiceId))];
	return new Map(invoiceIds.map((invoiceId) => [invoiceId, sumMoney(allocations.filter((allocation) => allocation.invoiceId === invoiceId).map((allocation) => allocation.amount))]));
}

/** Gross profit and margin on the invoices issued in the period asked for, by invoice, customer and cost centre; the financial year to date when no period is asked. */
export async function readMargins(supabase: SupabaseClient, organisationId: string, asked: AskedPeriod, today: string): Promise<MarginReport> {
	const period = booksPagePeriod(asked, today, await findFinancialYear(supabase, organisationId));
	refuseWhen(typeof period === 'string' ? period : null);
	const { start, end } = period as { start: string; end: string };
	const [summaries, named, allocations, centres] = await Promise.all([
		findInvoiceSummaries(supabase, organisationId, everyInvoice),
		findInvoicesToMap(supabase, organisationId),
		findAllocations(supabase, organisationId),
		findCostCentres(supabase, organisationId)
	]);
	const earning = summaries.filter((invoice) => earningStatuses.includes(invoice.status) && invoice.issueDate >= start && invoice.issueDate <= end);
	const lines = await findLinesByInvoice(supabase, organisationId, earning.map((invoice) => invoice.id));
	const invoices = earning.map(({ id, customerId, issueDate }) => {
		const { printedNumber = '', customerName = '' } = named.get(id) ?? {};
		return { invoiceId: id, printedNumber, customerId, customerName, issueDate, lines: lines.get(id) ?? [] };
	});
	const costCentreNames = new Map(centres.map((centre) => [centre.id, centre.name]));
	return buildMargins({ start, end }, { invoices, costsByInvoice: costsByInvoiceOf(allocations), costCentreNames });
}
