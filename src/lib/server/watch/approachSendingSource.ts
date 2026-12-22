import { sendDueApproaches } from '$lib/server/approaches/sendDueApproaches';
import { keepMessageIds } from '$lib/server/followUps/keepMessageIds';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { WatchOutcome } from './watchRunLog';
import type { WatchSource } from './watchSource';

export const approachSendingSourceName = 'approach_sending';

/** The hourly sending: this hour's share of the approach emails a person lined up, and of every email ready when automatic sending is on, within the day's limit. */
export const approachSendingSource: WatchSource = {
	name: approachSendingSourceName,
	summary: 'sends this hour\'s share of the approach emails lined up on the Pipeline, and of every email ready when automatic sending is on, within the day\'s limit',
	run: sendThenKeepThreads
};

/** Sends what is due, then keeps the Message-ID of each email sent, while Resend still holds it, for a follow-up to answer. */
async function sendThenKeepThreads(supabase: SupabaseClient): Promise<WatchOutcome> {
	const sending = await sendDueApproaches(supabase);
	await keepMessageIds(supabase);
	return sending;
}
