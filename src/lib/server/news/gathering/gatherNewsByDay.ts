import { daysToSweep } from '$lib/server/companiesHouse/accounts/daysToSweep';
import { describeTally, fileGatheredStories, type GatheredStory } from './fileGatheredStories';
import { findNewsWatchers, type NewsWatcher } from './newsWatchers';
import type { NewsSource } from '$lib/data/news/newsStoryRules';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { WatchProgress, WatchStart } from '$lib/server/watch/watchSource';
import type { SupabaseClient } from '@supabase/supabase-js';

const timeBudgetMilliseconds = 200_000;
export const nobodyWatching = 'No organisation with Business News on watches anything yet.';

/** A nightly gatherer: where its stories come from, how it reads one day of them, and which organisations each one is for. */
export type DailyNewsGatherer<Item> = {
	source: NewsSource;
	listDay: (day: string) => Promise<Item[]>;
	storiesFor: (watchers: NewsWatcher[], items: Item[]) => GatheredStory[];
};

/** Each day since the last day read, read once for every organisation watching and filed into the news of those it matches. */
export async function gatherNewsByDay<Item>(supabase: SupabaseClient, start: WatchStart, progress: WatchProgress, gatherer: DailyNewsGatherer<Item>): Promise<WatchOutcome> {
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
		const items = await gatherer.listDay(day);
		const tally = await fileGatheredStories(supabase, gatherer.source, gatherer.storiesFor(watchers, items));
		notes.push(describeTally(day, items.length, tally));
		rowsWritten += tally.filed;
		marker = day;
		await progress(marker, rowsWritten);
	}
	return { rowsWritten, resumeMarker: marker, note: notes.join(' ') || 'Nothing new to read.', isFinished: true };
}
