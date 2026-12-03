import type { SupabaseClient } from '@supabase/supabase-js';
import { parseNeverApproachReason, type NeverApproachReason } from '$lib/data/neverApproachRules';

/** That a person must never be approached, since when and why. */
export type NeverApproachMark = { since: string; reason: NeverApproachReason };

export async function getNeverApproachMark(supabase: SupabaseClient, personId: string): Promise<NeverApproachMark | null> {
	const { data, error } = await supabase.from('people').select('never_approach_since, never_approach_reason').eq('id', personId).maybeSingle();
	if (error) throw error;
	const reason = parseNeverApproachReason(data?.never_approach_reason);
	const since = (data?.never_approach_since as string | null | undefined) ?? null;
	if (reason === null || since === null) return null;
	return { since, reason };
}
