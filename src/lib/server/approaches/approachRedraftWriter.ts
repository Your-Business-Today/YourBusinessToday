import type { SupabaseClient } from '@supabase/supabase-js';
import { approachColumns, approachTables, parseApproachRow } from './approachRecord';
import { approachStates } from '$lib/data/approaches/approachRules';
import type { ApproachRedraft } from './validateApproachRedraft';
import type { ProspectApproach } from '$lib/data/approaches/approach';

/** Asks for a draft in the open batch to be written again; answers false when it is not a draft there any more. */
export async function askForRedraft(supabase: SupabaseClient, approachId: string, openBatchId: string, note: string | null): Promise<boolean> {
	const ask = { redraft_asked_at: new Date().toISOString(), redraft_note: note };
	const query = supabase.from(approachTables.approaches).update(ask).eq('id', approachId).eq('batch_id', openBatchId);
	const { data, error } = await query.eq('state', approachStates.drafted).select('id');
	if (error) throw error;
	return data.length > 0;
}

/** The drafts in the open batch a reviewer asked to be written again, the longest waiting first. */
export async function readRedraftAsks(supabase: SupabaseClient, openBatchId: string): Promise<ProspectApproach[]> {
	const query = supabase.from(approachTables.approaches).select(approachColumns).eq('batch_id', openBatchId).eq('state', approachStates.drafted);
	const { data, error } = await query.not('redraft_asked_at', 'is', null).order('redraft_asked_at');
	if (error) throw error;
	return data.map(parseApproachRow);
}

/** Replaces a draft's wording and clears any ask for a redraft; answers false when it is not a draft in the open batch. */
export async function replaceDraftWording(supabase: SupabaseClient, redraft: ApproachRedraft, openBatchId: string, redraftedBy: string): Promise<boolean> {
	const wording = {
		subject: redraft.subject,
		body: redraft.body,
		paragraph_findings: redraft.paragraphFindings,
		drafted_by: redraftedBy,
		redraft_asked_at: null,
		redraft_note: null
	};
	const query = supabase.from(approachTables.approaches).update(wording).eq('id', redraft.approachId).eq('batch_id', openBatchId);
	const { data, error } = await query.eq('state', approachStates.drafted).select('id');
	if (error) throw error;
	return data.length > 0;
}

/** The firm a draft is written to, or null when there is no such draft. */
export async function getDraftCompanyNumber(supabase: SupabaseClient, approachId: string): Promise<string | null> {
	const { data, error } = await supabase.from(approachTables.approaches).select('company_number').eq('id', approachId).maybeSingle();
	if (error) throw error;
	return (data?.company_number as string | undefined) ?? null;
}
