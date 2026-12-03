import { sendDueApproaches } from '$lib/server/approaches/sendDueApproaches';
import type { WatchSource } from './watchSource';

export const approachSendingSourceName = 'approach_sending';

/** Sends every email ready on the Pipeline when automatic sending is switched on, up to the daily cap. */
export const approachSendingSource: WatchSource = {
	name: approachSendingSourceName,
	summary: 'sends every approach email ready on the Pipeline when automatic sending is on, up to the daily cap',
	run: (supabase) => sendDueApproaches(supabase)
};
