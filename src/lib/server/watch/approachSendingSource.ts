import { sendDueApproaches } from '$lib/server/approaches/sendDueApproaches';
import type { WatchSource } from './watchSource';

export const approachSendingSourceName = 'approach_sending';

/** Sends what approved batches still hold, and the open batch too when automatic sending is switched on, up to the daily cap. */
export const approachSendingSource: WatchSource = {
	name: approachSendingSourceName,
	summary: 'sends the approach emails approved batches still hold, and the open batch when automatic sending is on, up to the daily cap',
	run: (supabase) => sendDueApproaches(supabase)
};
