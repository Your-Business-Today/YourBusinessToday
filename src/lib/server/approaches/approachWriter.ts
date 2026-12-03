import type { SupabaseClient } from '@supabase/supabase-js';
import { approachColumns, approachTables, parseApproachRow } from './approachRecord';
import { approachStates, type ApproachState } from '$lib/data/approaches/approachRules';
import type { ApproachDraft, ProspectApproach } from '$lib/data/approaches/approach';

const waitingToGo = [approachStates.drafted, approachStates.failed];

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

/** The emails waiting to go: drafted, or failed on an earlier try, and written from the firm's research; the oldest first. */
export async function readSendableDrafts(supabase: SupabaseClient, companyNumber: string | null): Promise<ProspectApproach[]> {
	const waiting = supabase.from(approachTables.approaches).select(approachColumns).in('state', waitingToGo).not('paragraph_findings', 'is', null);
	const query = companyNumber === null ? waiting : waiting.eq('company_number', companyNumber);
	const { data, error } = await query.order('drafted_at');
	if (error) throw error;
	return data.map(parseApproachRow);
}

/** Takes out every email to the firm that has not gone, and answers how many. */
export async function takeOutFirmDrafts(supabase: SupabaseClient, companyNumber: string): Promise<number> {
	const query = supabase.from(approachTables.approaches).update({ state: approachStates.removed }).eq('company_number', companyNumber);
	const { data, error } = await query.in('state', waitingToGo).select('id');
	if (error) throw error;
	return data.length;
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
