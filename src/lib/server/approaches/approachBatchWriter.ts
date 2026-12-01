import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables, batchColumns, parseBatchRow } from './approachRecord';
import { approachStates, batchOutcomes, type BatchOutcome } from '$lib/data/approaches/approachRules';
import type { ApproachBatch } from '$lib/data/approaches/approach';

const uniqueViolation = '23505';

/** The batch still being drafted into, or null when every batch has been reviewed. */
export async function readOpenBatch(supabase: SupabaseClient): Promise<ApproachBatch | null> {
	const { data, error } = await supabase.from(approachTables.batches).select(batchColumns).is('outcome', null).maybeSingle();
	if (error) throw error;
	return data === null ? null : parseBatchRow(data);
}

/** The open batch, opened now when there is none; two drafts opening one at once both land in the same batch. */
export async function openBatchId(supabase: SupabaseClient): Promise<string> {
	const open = await readOpenBatch(supabase);
	if (open !== null) return open.id;
	const { data, error } = await supabase.from(approachTables.batches).insert({}).select('id').single();
	const isOpenedByAnother = error?.code === uniqueViolation;
	if (isOpenedByAnother) return openBatchId(supabase);
	if (error) throw error;
	return data.id as string;
}

/** The batches reviewed, the latest first. */
export async function readReviewedBatches(supabase: SupabaseClient, most: number): Promise<ApproachBatch[]> {
	const query = supabase.from(approachTables.batches).select(batchColumns).not('outcome', 'is', null);
	const { data, error } = await query.order('reviewed_at', { ascending: false }).limit(most);
	if (error) throw error;
	return data.map(parseBatchRow);
}

/** An approved batch the daily cap held drafts back from, with who approved it, or null when they have since gone. */
export type ApprovedBatchWithDrafts = { batchId: string; reviewedBy: string | null };

/** The approved batches that still hold drafts the daily cap held back, the oldest drafted first. */
export async function readApprovedBatchesWithDrafts(supabase: SupabaseClient): Promise<ApprovedBatchWithDrafts[]> {
	const { data, error } = await supabase
		.from(approachTables.approaches)
		.select(`batch_id, ${approachTables.batches}!inner(outcome, reviewed_by)`)
		.eq('state', approachStates.drafted)
		.eq(`${approachTables.batches}.outcome`, batchOutcomes.approved)
		.order('drafted_at');
	if (error) throw error;
	const reviewers = new Map(data.map((row) => [row.batch_id as string, reviewerOf(row)]));
	return [...reviewers].map(([batchId, reviewedBy]) => ({ batchId, reviewedBy }));
}

function reviewerOf(row: Record<string, unknown>): string | null {
	const batch = row[approachTables.batches] as { reviewed_by: string | null };
	return batch.reviewed_by;
}

export type BatchReview = { outcome: BatchOutcome; reviewedBy: string; isSentAutomatically: boolean };

/** Closes the batch with its outcome; only the open batch can be reviewed, so a second review changes nothing. */
export async function closeBatch(supabase: SupabaseClient, batchId: string, review: BatchReview): Promise<boolean> {
	const row = { outcome: review.outcome, reviewed_by: review.reviewedBy, reviewed_at: new Date().toISOString(), is_sent_automatically: review.isSentAutomatically };
	const { data, error } = await supabase.from(approachTables.batches).update(row).eq('id', batchId).is('outcome', null).select('id');
	if (error) throw error;
	return data.length > 0;
}
