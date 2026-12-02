import { recheckProspectWebsites } from '$lib/server/websiteChecks/recheckProspectWebsites';
import type { WatchSource } from './watchSource';

/** Checks the website of every Prospect not checked in the last 90 days, so a weak one is flagged for a website pitch. */
export const websiteChecksSource: WatchSource = {
	name: 'website_checks',
	summary: "checks each Prospect's website once it is 90 days since the last check, flagging the weak ones for a website pitch",
	run: (supabase, _start, progress) => recheckProspectWebsites(supabase, progress)
};
