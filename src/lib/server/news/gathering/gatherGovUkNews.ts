import { listGovUkDocuments } from '$lib/server/govUk/listGovUkDocuments';
import { gatherNewsByDay } from './gatherNewsByDay';
import { govUkStoryNote, matchGovUkDocument } from './matchGovUkDocument';
import type { GatheredStory } from './fileGatheredStories';
import type { NewsWatcher } from './newsWatchers';
import type { GovUkDocument } from '$lib/server/govUk/govUkDocumentRecord';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { WatchProgress, WatchStart } from '$lib/server/watch/watchSource';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Each day's gov.uk news, guidance and consultations since the last day read, filed into the news of every organisation they match. */
export function gatherGovUkNews(supabase: SupabaseClient, start: WatchStart, progress: WatchProgress): Promise<WatchOutcome> {
	return gatherNewsByDay(supabase, start, progress, { source: 'gov_uk', listDay: listGovUkDocuments, storiesFor });
}

/** One story for each organisation a page matches, carrying the watched thing it matched and why. */
export function storiesFor(watchers: NewsWatcher[], documents: GovUkDocument[]): GatheredStory[] {
	return watchers.flatMap(({ organisationId, watchList }) =>
		documents.flatMap((document) => {
			const match = matchGovUkDocument(document, watchList);
			if (match === null) return [];
			const story = { headline: document.title, link: document.link, publishedOn: document.publishedOn, ...match, note: govUkStoryNote(document) };
			return [{ organisationId, story }];
		})
	);
}
