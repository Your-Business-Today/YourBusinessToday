import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates, batchOutcomes } from '$lib/data/approaches/approachRules';
import { closeBatch } from './approachBatchWriter';
import { moveBatchDrafts } from './approachWriter';
import { sendApproachBatch } from './sendApproachBatch';
import type { BatchSending } from '$lib/data/approaches/describeBatchSending';

export const batchAlreadyReviewed = 'That batch has been reviewed already, so nothing was changed.';

/** Approves the open batch as a whole and sends it now, as far as today's cap allows; or says it was reviewed already. */
export async function approveBatch(supabase: SupabaseClient, batchId: string, reviewerId: string, isSentAutomatically: boolean): Promise<BatchSending | string> {
	const review = { outcome: batchOutcomes.approved, reviewedBy: reviewerId, isSentAutomatically };
	const isClosed = await closeBatch(supabase, batchId, review);
	if (!isClosed) return batchAlreadyReviewed;
	return sendApproachBatch(supabase, batchId, reviewerId);
}

/** Rejects the open batch as a whole: nothing in it is sent, and its firms may be drafted for again. */
export async function rejectBatch(supabase: SupabaseClient, batchId: string, reviewerId: string): Promise<number | string> {
	const review = { outcome: batchOutcomes.rejected, reviewedBy: reviewerId, isSentAutomatically: false };
	const isClosed = await closeBatch(supabase, batchId, review);
	if (!isClosed) return batchAlreadyReviewed;
	return moveBatchDrafts(supabase, batchId, approachStates.removed);
}
