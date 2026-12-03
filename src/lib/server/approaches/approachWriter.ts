import type { SupabaseClient } from '@supabase/supabase-js';
import { approachColumns, approachTables, parseApproachRow } from './approachRecord';
import { approachStates, type ApproachState } from '$lib/data/approaches/approachRules';
import type { ApproachDraft, ProspectApproach } from '$lib/data/approaches/approach';

/** Keeps a drafted approach in the batch named; the database refuses a second approach to a firm not taken out. */
export async function insertApproach(supabase: SupabaseClient, batchId: string, draft: ApproachDraft, draftedBy: string): Promise<void> {
	const row = {
		batch_id: batchId,
		company_number: draft.companyNumber,
		to_email: draft.toEmail,
		subject: draft.subject,
		body: draft.body,
		paragraph_findings: draft.paragraphFindings,
		drafted_by: draftedBy
	};
	const { error } = await supabase.from(approachTables.approaches).insert(row);
	if (error) throw error;
}

/** Every approach in the batch, in the order it was drafted. */
export async function readBatchApproaches(supabase: SupabaseClient, batchId: string): Promise<ProspectApproach[]> {
	const { data, error } = await supabase.from(approachTables.approaches).select(approachColumns).eq('batch_id', batchId).order('drafted_at');
	if (error) throw error;
	return data.map(parseApproachRow);
}

/** Moves the batch's emails that are still drafts on to the state given, and answers how many moved. */
export async function moveBatchDrafts(supabase: SupabaseClient, batchId: string, state: ApproachState): Promise<number> {
	const query = supabase.from(approachTables.approaches).update({ state }).eq('batch_id', batchId);
	const { data, error } = await query.eq('state', approachStates.drafted).select('id');
	if (error) throw error;
	return data.length;
}

/** Takes one draft out of the open batch it sits in; one already sent, or in a reviewed batch, is left as it is. */
export async function removeDraft(supabase: SupabaseClient, approachId: string, openBatchId: string): Promise<boolean> {
	const query = supabase.from(approachTables.approaches).update({ state: approachStates.removed }).eq('id', approachId);
	const { data, error } = await query.eq('batch_id', openBatchId).eq('state', approachStates.drafted).select('id');
	if (error) throw error;
	return data.length > 0;
}

/** Records where one email got to when its send was tried. */
export async function markApproach(supabase: SupabaseClient, approachId: string, state: ApproachState): Promise<void> {
	const isSent = state === approachStates.sent;
	const row = isSent ? { state, sent_at: new Date().toISOString() } : { state };
	const { error } = await supabase.from(approachTables.approaches).update(row).eq('id', approachId);
	if (error) throw error;
}

/** How many approach emails have gone since the moment given. */
export async function countSentSince(supabase: SupabaseClient, since: string): Promise<number> {
	const query = supabase.from(approachTables.approaches).select('id', { count: 'exact', head: true });
	const { count, error } = await query.eq('state', approachStates.sent).gte('sent_at', since);
	if (error) throw error;
	return count ?? 0;
}
