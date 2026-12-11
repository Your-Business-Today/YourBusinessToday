import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChaserDraft } from '$lib/data/books/chasers/chaserDraft';
import { draftedChaser, type ChaserStatus } from '$lib/data/books/chasers/chaserRules';
import { invoiceNumberAsPrinted } from '$lib/server/books/invoiceNamings';
import { findInvoiceNumbers } from '$lib/server/books/chases/invoiceNumbers';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const chaserDraftsTable = 'books_chaser_drafts';
export const chaserDraftInvoicesTable = 'books_chaser_draft_invoices';

type DraftRow = {
	id: string;
	customer_id: string;
	send_to: string;
	subject: string;
	body: string;
	next_chase_on: string | null;
	status: ChaserStatus;
	drafted_by_name: string;
	drafted_at: string;
};
type CoveredRow = { draft_id: string; invoice_id: string };

const draftColumns = 'id, customer_id, send_to, subject, body, next_chase_on, status, drafted_by_name, drafted_at';

/** Which chasers to read: one by id, or those waiting to send for one customer or every customer. */
export type ChaserAsked = { draftId: string | null; customerId: string | null; invoicePrefix: string };

async function selectDrafts(supabase: SupabaseClient, organisationId: string, asked: ChaserAsked): Promise<DraftRow[]> {
	const all = supabase.from(chaserDraftsTable).select(draftColumns).eq('organisation_id', organisationId);
	const forCustomer = asked.customerId === null ? all : all.eq('customer_id', asked.customerId);
	const query = asked.draftId === null ? forCustomer.eq('status', draftedChaser) : forCustomer.eq('id', asked.draftId);
	const { data, error } = await query.order('drafted_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data as DraftRow[];
}

async function coveredBy(supabase: SupabaseClient, draftIds: string[]): Promise<CoveredRow[]> {
	if (draftIds.length === 0) return [];
	const { data, error } = await supabase.from(chaserDraftInvoicesTable).select('draft_id, invoice_id').in('draft_id', draftIds);
	if (error) throw error;
	return data as CoveredRow[];
}

function draftOf(row: DraftRow, invoiceIds: string[], printedOf: (invoiceId: string) => string): ChaserDraft {
	const { id, subject, body, status } = row;
	const kept = { customerId: row.customer_id, sendTo: row.send_to, nextChaseOn: row.next_chase_on, draftedByName: row.drafted_by_name, draftedAt: row.drafted_at };
	return { id, subject, body, status, ...kept, invoiceIds, invoiceNumbers: invoiceIds.map(printedOf) };
}

/** The chasers asked for, latest first, each with the invoices it covers; none before 0347 has run. */
export async function findChaserDrafts(supabase: SupabaseClient, organisationId: string, asked: ChaserAsked): Promise<ChaserDraft[]> {
	const rows = await selectDrafts(supabase, organisationId, asked);
	const covered = await coveredBy(supabase, rows.map((row) => row.id));
	const numbers = await findInvoiceNumbers(supabase, [...new Set(covered.map((row) => row.invoice_id))]);
	const printedOf = (invoiceId: string) => invoiceNumberAsPrinted(asked, numbers.get(invoiceId) ?? 0);
	const invoicesOf = (draftId: string) => covered.filter((row) => row.draft_id === draftId).map((row) => row.invoice_id);
	return rows.map((row) => draftOf(row, invoicesOf(row.id), printedOf));
}
