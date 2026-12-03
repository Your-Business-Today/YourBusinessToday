import type { WatchedThing } from '$lib/data/news/watchListRules';

/** What a gatherer found a story matched, ready for the story's watched thing and its reason. */
export type WatchedMatch = { watchedThingId: string; matchReason: string };

const watchedWordKind = 'word';
const regularExpressionSpecials = /[.*+?^${}()|[\]\\]/g;

/** The first word on the watch list that the text holds as a whole word or phrase, whatever its case and plural or not, or null. */
export function matchWatchedWord(text: string, watchList: WatchedThing[]): WatchedMatch | null {
	const word = watchList.find((thing) => thing.kind === watchedWordKind && holdsWholeWord(text, thing.value));
	if (word === undefined) return null;
	return { watchedThingId: word.id, matchReason: `word: ${word.value}` };
}

function holdsWholeWord(text: string, word: string): boolean {
	const escaped = word.replace(regularExpressionSpecials, '\\$&');
	return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}(s|es)?($|[^\\p{L}\\p{N}])`, 'iu').test(text);
}
