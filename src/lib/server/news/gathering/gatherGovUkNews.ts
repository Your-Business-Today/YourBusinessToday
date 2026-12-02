import { daysToSweep } from '$lib/server/companiesHouse/accounts/daysToSweep';
import { listGovUkDocuments } from '$lib/server/govUk/listGovUkDocuments';
import { describeTally, fileGatheredStories, type GatheredStory } from './fileGatheredStories';
import { findNewsWatchers, type NewsWatcher } from './newsWatchers';
import { govUkStoryNote, matchGovUkDocument } from './matchGovUkDocument';
import type { GovUkDocument } from '$lib/server/govUk/govUkDocumentRecord';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { WatchProgress, WatchStart } from '$lib/server/watch/watchSource';
import type { SupabaseClient } from '@supabase/supabase-js';

const timeBudgetMilliseconds = 200_000;
export const nobodyWatching = 'No organisation with Business News on watches anything yet.';

/** Each day's gov.uk news, guidance and consultations since the last day read, filed into the news of every organisation they match. */
export async function gatherGovUkNews(supabase: SupabaseClient, start: WatchStart, progress: WatchProgress): Promise<WatchOutcome> {
	const watchers = await findNewsWatchers(supabase);
	const days = daysToSweep(start.resumeMarker, new Date());
	const lastDay = days.at(-1) ?? start.resumeMarker;
	if (watchers.length === 0) return { rowsWritten: 0, resumeMarker: lastDay, note: nobodyWatching, isFinished: true };
	const stopAt = Date.now() + timeBudgetMilliseconds;
	let marker = start.resumeMarker;
	let rowsWritten = 0;
	const notes: string[] = [];
	for (const day of days) {
		const isOutOfTime = Date.now() > stopAt;
		if (isOutOfTime) return { rowsWritten, resumeMarker: marker, note: `Out of time after ${marker}.`, isFinished: false };
		const documents = await listGovUkDocuments(day);
		const tally = await fileGatheredStories(supabase, 'gov_uk', storiesFor(watchers, documents));
		notes.push(describeTally(day, documents.length, tally));
		rowsWritten += tally.filed;
		marker = day;
		await progress(marker, rowsWritten);
	}
	return { rowsWritten, resumeMarker: marker, note: notes.join(' ') || 'Nothing new to read.', isFinished: true };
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
