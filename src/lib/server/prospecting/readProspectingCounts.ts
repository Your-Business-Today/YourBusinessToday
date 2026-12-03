import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

type CountedQuery = PromiseLike<{ count: number | null; error: unknown }>;

export async function countOf(query: CountedQuery): Promise<number> {
	const { count, error } = await query;
	if (isSchemaNotYetMigrated(error)) return 0;
	if (error) throw error;
	return count ?? 0;
}

function countApproaches(supabase: SupabaseClient) {
	return supabase.from(approachTables.approaches).select('id', { count: 'exact', head: true });
}

/** How many drafted approaches wait in the batch for a person to review. */
export function readAwaitingReviewCount(supabase: SupabaseClient): Promise<number> {
	return countOf(countApproaches(supabase).eq('state', approachStates.drafted));
}

/** How many approach emails have gone, the Sent stage's count. */
export function readSentCount(supabase: SupabaseClient): Promise<number> {
	return countOf(countApproaches(supabase).eq('state', approachStates.sent));
}
