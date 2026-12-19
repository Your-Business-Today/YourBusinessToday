import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';

type CountedQuery = PromiseLike<{ count: number | null; error: unknown }>;

export async function countOf(query: CountedQuery): Promise<number> {
	const { count, error } = await query;
	if (await isWaitingOnMigration(error, 'readProspectingCounts')) return 0;
	if (error) throw error;
	return count ?? 0;
}

function countApproaches(supabase: SupabaseClient) {
	return supabase.from(approachTables.approaches).select('id', { count: 'exact', head: true });
}

/** How many emails written from their firm's research wait for Send, the Ready to send stage's count. */
export function readReadyToSendCount(supabase: SupabaseClient): Promise<number> {
	const waitingToGo = [approachStates.drafted, approachStates.failed];
	return countOf(countApproaches(supabase).in('state', waitingToGo).not('paragraph_findings', 'is', null));
}

/** How many approach emails have gone, the Sent stage's count. */
export function readSentCount(supabase: SupabaseClient): Promise<number> {
	return countOf(countApproaches(supabase).eq('state', approachStates.sent));
}
