import type { SupabaseClient } from '@supabase/supabase-js';
import { followUpStates, type FollowUp, type FollowUpState } from '$lib/data/followUps/followUp';

const followUpsTable = 'approach_follow_ups';
const waitingToGo = [followUpStates.drafted, followUpStates.failed];

function parseFollowUp(row: Record<string, unknown>): FollowUp {
	return {
		id: row.id as string,
		body: row.body as string,
		state: row.state as FollowUpState,
		draftedAt: row.drafted_at as string,
		sentAt: (row.sent_at ?? null) as string | null
	};
}

/** Every follow-up to one approach email, the oldest first; none when there is no email yet. */
export async function readFollowUps(supabase: SupabaseClient, approachId: string | null): Promise<FollowUp[]> {
	if (approachId === null) return [];
	const kept = supabase.from(followUpsTable).select('id, body, state, drafted_at, sent_at').eq('approach_id', approachId);
	const { data, error } = await kept.order('drafted_at');
	if (error) throw error;
	return data.map(parseFollowUp);
}

export async function insertFollowUp(supabase: SupabaseClient, approachId: string, body: string, draftedBy: string): Promise<void> {
	const { error } = await supabase.from(followUpsTable).insert({ approach_id: approachId, body, drafted_by: draftedBy });
	if (error) throw error;
}

/** Replaces the words of a follow-up not yet sent; answers false when it has gone or is going. */
export async function rewriteFollowUp(supabase: SupabaseClient, followUpId: string, body: string, draftedBy: string): Promise<boolean> {
	const wording = { body, drafted_by: draftedBy, drafted_at: new Date().toISOString(), state: followUpStates.drafted };
	const { data, error } = await supabase.from(followUpsTable).update(wording).eq('id', followUpId).in('state', waitingToGo).select('id');
	if (error) throw error;
	return data.length > 0;
}

/** Claims a follow-up for one sending, worded as it was read; answers false when another press has it or its words have changed. */
export async function claimFollowUp(supabase: SupabaseClient, followUp: FollowUp, sentBy: string): Promise<boolean> {
	const claim = supabase.from(followUpsTable).update({ state: followUpStates.sending, sent_by: sentBy }).eq('id', followUp.id);
	const { data, error } = await claim.eq('drafted_at', followUp.draftedAt).in('state', waitingToGo).select('id');
	if (error) throw error;
	return data.length > 0;
}

/** Records where a claimed follow-up got to when its send was tried. */
export async function markFollowUp(supabase: SupabaseClient, followUpId: string, state: FollowUpState): Promise<void> {
	const isSent = state === followUpStates.sent;
	const row = isSent ? { state, sent_at: new Date().toISOString() } : { state };
	const { error } = await supabase.from(followUpsTable).update(row).eq('id', followUpId);
	if (error) throw error;
}

/** How many follow-ups have gone since the moment given, which count towards the day's limit as first emails do. */
export async function countFollowUpsSentSince(supabase: SupabaseClient, since: string): Promise<number> {
	const query = supabase.from(followUpsTable).select('id', { count: 'exact', head: true });
	const { count, error } = await query.eq('state', followUpStates.sent).gte('sent_at', since);
	if (error) throw error;
	return count ?? 0;
}
