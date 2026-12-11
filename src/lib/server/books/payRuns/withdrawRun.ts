import type { SupabaseClient } from '@supabase/supabase-js';
import { validateRecordId } from '$lib/data/isUuid';
import { payRunRefusals } from '$lib/data/books/payRuns/payRunRules';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { withdrawPayRun } from './keepPayRun';

/** Withdraws a run that is still drawn up, so its bills go back on the list for another; an approved run stays. */
export async function withdrawRun(supabase: SupabaseClient, organisationId: string, payRunId: unknown): Promise<void> {
	const runId = String(payRunId ?? '');
	refuseWhen(validateRecordId('payRunId', runId));
	const isWithdrawn = await withdrawPayRun(supabase, organisationId, runId);
	refuseWhen(isWithdrawn ? null : payRunRefusals.notDrawnUp);
}
