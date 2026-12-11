import type { SupabaseClient } from '@supabase/supabase-js';
import { draftedChaser, sentChaser, withdrawnChaser } from '$lib/data/books/chasers/chaserRules';
import { chaserDraftInvoicesTable, chaserDraftsTable } from './chaserRecords';

/** A chaser to keep: whose books, the customer, where it goes, its words, the day to chase again, its invoices and who drafted it. */
export type ChaserToKeep = {
	organisationId: string;
	customerId: string;
	sendTo: string;
	subject: string;
	body: string;
	nextChaseOn: string | null;
	invoiceIds: string[];
	draftedBy: string;
	draftedByName: string;
};

function draftRowOf(kept: ChaserToKeep) {
	const words = { send_to: kept.sendTo, subject: kept.subject, body: kept.body, next_chase_on: kept.nextChaseOn };
	return { organisation_id: kept.organisationId, customer_id: kept.customerId, ...words, drafted_by: kept.draftedBy, drafted_by_name: kept.draftedByName };
}

/** Keeps the chaser and the invoices it covers, and answers its id; a chaser whose invoices could not be kept is taken away. */
export async function keepChaserDraft(supabase: SupabaseClient, kept: ChaserToKeep): Promise<string> {
	const { data, error } = await supabase.from(chaserDraftsTable).insert(draftRowOf(kept)).select('id').single();
	if (error) throw error;
	const draftId = (data as { id: string }).id;
	const rows = kept.invoiceIds.map((invoiceId) => ({ draft_id: draftId, invoice_id: invoiceId, organisation_id: kept.organisationId }));
	const { error: coveredError } = await supabase.from(chaserDraftInvoicesTable).insert(rows);
	if (coveredError === null) return draftId;
	await supabase.from(chaserDraftsTable).delete().eq('id', draftId);
	throw coveredError;
}

/** Who settled a chaser and, when it was sent, the chase it was kept as. */
export type ChaserSettled = { organisationId: string; draftId: string; settledBy: string; settledByName: string; chaseId: string | null };

/** Marks a chaser still waiting as sent (with its chase) or withdrawn (with none); answers whether it was still waiting. */
export async function settleChaserDraft(supabase: SupabaseClient, settled: ChaserSettled): Promise<boolean> {
	const status = settled.chaseId === null ? withdrawnChaser : sentChaser;
	const change = { status, settled_by: settled.settledBy, settled_by_name: settled.settledByName, settled_at: new Date().toISOString(), chase_id: settled.chaseId };
	const query = supabase.from(chaserDraftsTable).update(change).eq('organisation_id', settled.organisationId).eq('id', settled.draftId).eq('status', draftedChaser);
	const { data, error } = await query.select('id');
	if (error) throw error;
	return (data as unknown[]).length > 0;
}
