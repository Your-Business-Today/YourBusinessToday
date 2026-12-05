import { sweepFilings } from '$lib/server/register/sweepFilings';
import type { WatchSource } from './watchSource';

export const filingsSourceName = 'filings';

/** Every new filing by a firm on the Pipeline, a lead or a client, and any change to its standing, within a day, when the key exists. */
export const filingsSource: WatchSource = {
	name: filingsSourceName,
	summary: 'reads the filing history and profile of the firms on the Pipeline, the leads and the clients, the longest unchecked first, and keeps what is new',
	run: sweepFilings
};
