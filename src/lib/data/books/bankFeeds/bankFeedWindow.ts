import { addDays } from '$lib/data/calendarDays';

/** The whole UK days one run brings in, first to last, or null when there is no finished day to bring in yet. */
export type FeedDays = { from: string; to: string };

/** Where a feed stands when it runs: the first day it brings in, the last day it has brought in, and today on a UK clock. */
export type FeedPlace = { startsOn: string; broughtInTo: string | null; today: string };

/** Days already brought in that each run reads again, so a payment Starling settles a few days late still comes in. */
export const daysReadAgain = 5;

/** How far back a new feed starts when the books hold no line yet. */
export const daysBroughtInAtFirst = 90;

const yesterday = -1;
const theDayAfter = 1;

/** The finished days a run brings in: from a few days before the last one brought in, never before the feed starts, to yesterday. */
export function feedDaysOf(place: FeedPlace): FeedDays | null {
	const to = addDays(place.today, yesterday);
	const readAgainFrom = place.broughtInTo === null ? place.startsOn : addDays(place.broughtInTo, -daysReadAgain);
	const from = readAgainFrom < place.startsOn ? place.startsOn : readAgainFrom;
	if (from > to) return null;
	return { from, to };
}

/** The first day a new feed brings in: the day after the books' last line, so a statement brought in by hand is not brought in again. */
export function firstFeedDayOf(lastLineDate: string | null, today: string): string {
	if (lastLineDate === null) return addDays(today, -daysBroughtInAtFirst);
	return addDays(lastLineDate, theDayAfter);
}
