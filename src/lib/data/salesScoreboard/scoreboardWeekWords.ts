import { formatBritishDate } from '$lib/data/britishDate';
import type { ScoreboardWeek } from './scoreboardWeek';

/** The page that shows the scoreboard, which the email links to. */
export const scoreboardPath = '/clients/scoreboard';

/** The week the scoreboard covers, in words: Monday to Sunday. */
export function weekInWords(week: ScoreboardWeek): string {
	return `${formatBritishDate(week.monday)} to ${formatBritishDate(week.sunday)}`;
}
