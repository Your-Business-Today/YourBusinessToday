import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from './approachRecord';
import { approachStates } from '$lib/data/approaches/approachRules';
import type { ApproachRedraft } from './validateApproachRedraft';

/** Replaces the wording of an email not yet sent, and clears any old ask for a redraft; answers false when it has gone or been taken out. */
export async function replaceDraftWording(supabase: SupabaseClient, redraft: ApproachRedraft, redraftedBy: string): Promise<boolean> {
	const wording = {
		subject: redraft.subject,
		body: redraft.body,
		paragraph_findings: redraft.paragraphFindings,
		drafted_by: redraftedBy,
		redraft_asked_at: null,
		redraft_note: null
	};
	const query = supabase.from(approachTables.approaches).update(wording).eq('id', redraft.approachId);
	const { data, error } = await query.in('state', [approachStates.drafted, approachStates.failed]).select('id');
	if (error) throw error;
	return data.length > 0;
}

/** The firm a draft is written to, or null when there is no such draft. */
export async function getDraftCompanyNumber(supabase: SupabaseClient, approachId: string): Promise<string | null> {
	const { data, error } = await supabase.from(approachTables.approaches).select('company_number').eq('id', approachId).maybeSingle();
	if (error) throw error;
	return (data?.company_number as string | undefined) ?? null;
}
