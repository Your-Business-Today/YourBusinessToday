import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChaseInput } from '$lib/data/books/chases/chase';
import { chaseInvoicesTable, chasesTable } from './chaseRecords';

/** A chase to keep: whose books, the chase as given and who made it. */
export type ChaseToKeep = { organisationId: string; chase: ChaseInput; chasedBy: string; chasedByName: string };

function chaseRowOf(kept: ChaseToKeep) {
	const { chase } = kept;
	const said = { organisation_id: kept.organisationId, customer_id: chase.customerId, chased_on: chase.chasedOn, method: chase.method, note: chase.note };
	const promise = { promised_amount: chase.promisedAmount, promised_on: chase.promisedOn, next_chase_on: chase.nextChaseOn };
	return { ...said, ...promise, chased_by: kept.chasedBy, chased_by_name: kept.chasedByName };
}

/** Keeps the chase and the invoices it covers, and answers its id; a chase whose invoices could not be kept is taken away. */
export async function keepChase(supabase: SupabaseClient, kept: ChaseToKeep): Promise<string> {
	const { data, error } = await supabase.from(chasesTable).insert(chaseRowOf(kept)).select('id').single();
	if (error) throw error;
	const chaseId = (data as { id: string }).id;
	const { invoiceIds } = kept.chase;
	const rows = invoiceIds.map((invoiceId) => ({ chase_id: chaseId, invoice_id: invoiceId, organisation_id: kept.organisationId }));
	const { error: coveredError } = await supabase.from(chaseInvoicesTable).insert(rows);
	if (coveredError === null) return chaseId;
	await supabase.from(chasesTable).delete().eq('id', chaseId);
	throw coveredError;
}
