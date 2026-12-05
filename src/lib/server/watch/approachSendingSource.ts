import { sendDueApproaches } from '$lib/server/approaches/sendDueApproaches';
import type { WatchSource } from './watchSource';

export const approachSendingSourceName = 'approach_sending';

/** The hourly sending: this hour's share of the approach emails a person lined up, and of every email ready when automatic sending is on, within the day's limit. */
export const approachSendingSource: WatchSource = {
	name: approachSendingSourceName,
	summary: 'sends this hour\'s share of the approach emails lined up on the Pipeline, and of every email ready when automatic sending is on, within the day\'s limit',
	run: (supabase) => sendDueApproaches(supabase)
};
