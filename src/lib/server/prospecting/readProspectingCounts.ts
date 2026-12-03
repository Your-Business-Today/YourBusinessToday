import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { invitationsTable } from '$lib/server/preOnboarding/preOnboardingRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { ProspectingCounts } from '$lib/data/prospecting/prospectingCounts';

const pickedTable = 'picked_prospects';
const noEmail = '';

type CountedQuery = PromiseLike<{ count: number | null; error: unknown }>;

export async function countOf(query: CountedQuery): Promise<number> {
	const { count, error } = await query;
	if (isSchemaNotYetMigrated(error)) return 0;
	if (error) throw error;
	return count ?? 0;
}

function countPicked(supabase: SupabaseClient) {
	return supabase.from(pickedTable).select('company_number', { count: 'exact', head: true });
}

function countApproaches(supabase: SupabaseClient) {
	return supabase.from(approachTables.approaches).select('id', { count: 'exact', head: true });
}

function countReplies(supabase: SupabaseClient) {
	return supabase.from(invitationsTable).select('id', { count: 'exact', head: true });
}

/** How many firms YBT has picked, the first step of the sales journey. */
export function readPickedCount(supabase: SupabaseClient): Promise<number> {
	return countOf(countPicked(supabase));
}

/** How many drafted approaches wait in the batch for a person to review. */
export function readAwaitingReviewCount(supabase: SupabaseClient): Promise<number> {
	return countOf(countApproaches(supabase).eq('state', approachStates.drafted));
}

/** How many approach emails have gone, the Outbox's count. */
export function readSentCount(supabase: SupabaseClient): Promise<number> {
	return countOf(countApproaches(supabase).eq('state', approachStates.sent));
}

/** The line of counts across the top of Prospecting, read in one go. */
export async function readProspectingCounts(supabase: SupabaseClient): Promise<ProspectingCounts> {
	const [pickedCount, emailsFoundCount, draftedCount, awaitingReviewCount, sentCount, repliedCount, bookedCount] = await Promise.all([
		readPickedCount(supabase),
		countOf(countPicked(supabase).neq('email', noEmail)),
		countOf(countApproaches(supabase).neq('state', approachStates.removed)),
		readAwaitingReviewCount(supabase),
		readSentCount(supabase),
		countOf(countReplies(supabase)),
		countOf(countReplies(supabase).not('meeting_at', 'is', null))
	]);
	return { pickedCount, emailsFoundCount, draftedCount, awaitingReviewCount, sentCount, repliedCount, bookedCount };
}
