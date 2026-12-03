import { listTenderNotices } from '$lib/server/tenders/listTenderNotices';
import { gatherNewsByDay } from './gatherNewsByDay';
import { matchTenderNotice, tenderStoryNote } from './matchTenderNotice';
import type { GatheredStory } from './fileGatheredStories';
import type { NewsWatcher } from './newsWatchers';
import type { TenderNotice } from '$lib/server/tenders/tenderNoticeRecord';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { WatchProgress, WatchStart } from '$lib/server/watch/watchSource';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Each day's tenders on Find a Tender and Contracts Finder since the last day read, filed into the news of every organisation they fit. */
export function gatherPublicTenders(supabase: SupabaseClient, start: WatchStart, progress: WatchProgress): Promise<WatchOutcome> {
	return gatherNewsByDay(supabase, start, progress, { source: 'tender', listDay: listTenderNotices, storiesFor: tenderStoriesFor });
}

/** One story for each organisation a tender fits, its line carrying the buyer, the value and the closing date. */
export function tenderStoriesFor(watchers: NewsWatcher[], notices: TenderNotice[]): GatheredStory[] {
	return watchers.flatMap(({ organisationId, watchList }) =>
		notices.flatMap((notice) => {
			const match = matchTenderNotice(notice, watchList);
			if (match === null) return [];
			const story = { headline: notice.title, link: notice.link, publishedOn: notice.publishedOn, ...match, note: tenderStoryNote(notice) };
			return [{ organisationId, story }];
		})
	);
}
