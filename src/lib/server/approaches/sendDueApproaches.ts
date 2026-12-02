import type { SupabaseClient } from '@supabase/supabase-js';
import { approveBatch } from './reviewApproachBatch';
import { readApprovedBatchesWithDrafts, readOpenBatch } from './approachBatchWriter';
import { readApproachSending } from './approachSending';
import { readBatchApproaches } from './approachWriter';
import { approachStates } from '$lib/data/approaches/approachRules';
import { sendApproachBatch } from './sendApproachBatch';
import type { BatchSending } from '$lib/data/approaches/describeBatchSending';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';

const noMarker = '';

/**
 * The daily run: first the drafts an approved batch still holds because the cap held them back, then, when an
 * administrator has switched automatic sending on, the open batch, approved in their name and sent without review.
 */
export async function sendDueApproaches(supabase: SupabaseClient): Promise<WatchOutcome> {
	const sending = await readApproachSending(supabase);
	const sendings = await sendHeldBack(supabase, sending.switchedBy);
	const isSendingAutomatically = sending.isAutomatic && sending.switchedBy !== null;
	const openSendings = isSendingAutomatically ? await sendOpenBatch(supabase, sending.switchedBy as string) : [];
	sendings.push(...openSendings);
	const sentCount = sendings.reduce((total, batch) => total + batch.sent, 0);
	return { rowsWritten: sentCount, resumeMarker: noMarker, note: describeRun(sendings, sending.isAutomatic), isFinished: true };
}

/** Sends what each approved batch still holds, in the name of whoever approved it, or of the switch when they have gone. */
async function sendHeldBack(supabase: SupabaseClient, switchedBy: string | null): Promise<BatchSending[]> {
	const sendings: BatchSending[] = [];
	const heldBack = await readApprovedBatchesWithDrafts(supabase);
	for (const batch of heldBack) {
		const actorId = batch.reviewedBy ?? switchedBy;
		if (actorId === null) continue;
		const sent = await sendApproachBatch(supabase, batch.batchId, actorId);
		sendings.push(sent);
	}
	return sendings;
}

async function sendOpenBatch(supabase: SupabaseClient, switchedBy: string): Promise<BatchSending[]> {
	const open = await readOpenBatch(supabase);
	if (open === null) return [];
	const approaches = await readBatchApproaches(supabase, open.id);
	const hasDrafts = approaches.some((approach) => approach.state === approachStates.drafted);
	if (!hasDrafts) return [];
	const isSentAutomatically = true;
	const outcome = await approveBatch(supabase, open.id, switchedBy, isSentAutomatically);
	return typeof outcome === 'string' ? [] : [outcome];
}

function describeRun(sendings: BatchSending[], isAutomatic: boolean): string {
	const total = (count: (batch: BatchSending) => number) => sendings.reduce((sum, batch) => sum + count(batch), 0);
	const switchState = isAutomatic ? 'Automatic sending is on.' : 'Automatic sending is off, so the open batch waits for review.';
	const counts = `${total((batch) => batch.sent)} sent, ${total((batch) => batch.withheld)} withheld, ${total((batch) => batch.failed)} failed, ${total((batch) => batch.leftForLater)} left for tomorrow.`;
	const isUnconfigured = sendings.some((batch) => batch.isEmailUnconfigured);
	return `${counts} ${switchState}${isUnconfigured ? ' Email is not configured, so nothing could go.' : ''}`;
}
