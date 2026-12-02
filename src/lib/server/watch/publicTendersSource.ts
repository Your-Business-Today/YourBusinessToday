import { gatherPublicTenders } from '$lib/server/news/gathering/gatherPublicTenders';
import type { WatchSource } from './watchSource';

export const publicTendersSourceName = 'public_tenders';

/** The public tenders that fit each organisation's Business News watch list, the night after they are published. */
export const publicTendersSource: WatchSource = {
	name: publicTendersSourceName,
	summary: "reads Find a Tender and Contracts Finder and files the tenders that fit each watch list's CPV codes and words into Business News",
	run: gatherPublicTenders
};
