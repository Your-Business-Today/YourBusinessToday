import type { SupabaseClient } from '@supabase/supabase-js';
import { describeSending } from '$lib/data/approaches/describeSending';
import { readApproachSending } from './approachSending';
import { sendAllReady } from './sendReadyApproaches';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';

const noMarker = '';
const switchedOff = 'Automatic sending is off, so every email ready waits for Send on the Pipeline.';

/** The daily run: when an administrator has switched automatic sending on, every email ready goes in their name, up to the cap. */
export async function sendDueApproaches(supabase: SupabaseClient): Promise<WatchOutcome> {
	const sending = await readApproachSending(supabase);
	const switchedBy = sending.switchedBy;
	const isSendingAutomatically = sending.isAutomatic && switchedBy !== null;
	if (!isSendingAutomatically) return { rowsWritten: 0, resumeMarker: noMarker, note: switchedOff, isFinished: true };
	const tally = await sendAllReady(supabase, switchedBy);
	return { rowsWritten: tally.sent, resumeMarker: noMarker, note: `${describeSending(tally)} Automatic sending is on.`, isFinished: true };
}
