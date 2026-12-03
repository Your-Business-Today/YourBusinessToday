import { gatherWatchedCompanyFilings } from '$lib/server/news/gathering/gatherWatchedCompanyFilings';
import type { WatchSource } from './watchSource';

export const watchedCompanyFilingsSourceName = 'watched_company_filings';

/** The new filings and changes of standing of every company a Business News watch list names, once the key exists. */
export const watchedCompanyFilingsSource: WatchSource = {
	name: watchedCompanyFilingsSourceName,
	summary: 'reads the filing history and profile of every watched company and files what is new into the Business News of each organisation watching it',
	run: gatherWatchedCompanyFilings
};
