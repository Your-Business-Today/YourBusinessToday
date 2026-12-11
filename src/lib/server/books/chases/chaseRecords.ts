import type { SupabaseClient } from '@supabase/supabase-js';
import type { Chase } from '$lib/data/books/chases/chase';
import type { ChaseMethod } from '$lib/data/books/chases/chaseRules';
import { invoiceNumberAsPrinted } from '$lib/server/books/invoiceNamings';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const chasesTable = 'books_invoice_chases';
export const chaseInvoicesTable = 'books_invoice_chase_invoices';

type ChaseRow = {
	id: string;
	customer_id: string;
	chased_on: string;
	method: ChaseMethod;
	note: string;
	promised_amount: number | string | null;
	promised_on: string | null;
	next_chase_on: string | null;
	chased_by_name: string;
	recorded_at: string;
};
type CoveredRow = { chase_id: string; invoice_id: string };
type NumberRow = { id: string; invoice_number: number };

const chaseColumns = 'id, customer_id, chased_on, method, note, promised_amount, promised_on, next_chase_on, chased_by_name, recorded_at';

async function selectChases(supabase: SupabaseClient, organisationId: string, customerId: string | null): Promise<ChaseRow[]> {
	const all = supabase.from(chasesTable).select(chaseColumns).eq('organisation_id', organisationId);
	const query = customerId === null ? all : all.eq('customer_id', customerId);
	const { data, error } = await query.order('chased_on', { ascending: false }).order('recorded_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data as ChaseRow[];
}

async function readCovered(supabase: SupabaseClient, chaseIds: string[]): Promise<CoveredRow[]> {
	if (chaseIds.length === 0) return [];
	const { data, error } = await supabase.from(chaseInvoicesTable).select('chase_id, invoice_id').in('chase_id', chaseIds);
	if (error) throw error;
	return data as CoveredRow[];
}

async function numbersOfInvoices(supabase: SupabaseClient, invoiceIds: string[]): Promise<Map<string, number>> {
	if (invoiceIds.length === 0) return new Map();
	const { data, error } = await supabase.from('books_invoices').select('id, invoice_number').in('id', invoiceIds);
	if (error) throw error;
	return new Map((data as NumberRow[]).map((row) => [row.id, row.invoice_number]));
}

const amountOf = (amount: number | string | null) => (amount === null ? null : Number(amount));

function chaseOf(row: ChaseRow, invoiceIds: string[], printedOf: (invoiceId: string) => string): Chase {
	const { id, note, method } = row;
	const promise = { promisedAmount: amountOf(row.promised_amount), promisedOn: row.promised_on, nextChaseOn: row.next_chase_on };
	const said = { customerId: row.customer_id, chasedOn: row.chased_on, method, note, chasedByName: row.chased_by_name, recordedAt: row.recorded_at };
	return { id, ...said, ...promise, invoiceIds, invoiceNumbers: invoiceIds.map(printedOf) };
}

/** The chases on an organisation's register, or one customer's, latest first, each with the invoices it covers; none before 0346 has run. */
export async function findChases(supabase: SupabaseClient, organisationId: string, asked: { customerId: string | null; invoicePrefix: string }): Promise<Chase[]> {
	const rows = await selectChases(supabase, organisationId, asked.customerId);
	const covered = await readCovered(supabase, rows.map((row) => row.id));
	const numbers = await numbersOfInvoices(supabase, [...new Set(covered.map((row) => row.invoice_id))]);
	const printedOf = (invoiceId: string) => invoiceNumberAsPrinted(asked, numbers.get(invoiceId) ?? 0);
	const invoicesOf = (chaseId: string) => covered.filter((row) => row.chase_id === chaseId).map((row) => row.invoice_id);
	return rows.map((row) => chaseOf(row, invoicesOf(row.id), printedOf));
}
