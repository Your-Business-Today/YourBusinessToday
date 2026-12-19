import { addDays, addWeeks, weekStartOf } from '$lib/data/calendarDays';
import { isCalendarDate } from '$lib/data/calendarDate';
import { callArchiveDays } from './archivedCall';
import { momentOnUkClock } from '$lib/data/ukClock';

/** One week of calls, Monday to Sunday on the UK clock: its days, and the moments it starts and ends. */
export type ReviewWeek = { monday: string; sunday: string; from: string; to: string };

/** The address part that names the week a review page shows, by any date in it. */
export const reviewWeekQueryKey = 'week';

const midnight = '00:00';
const daysFromMondayToSunday = 6;

function ukMidnightOf(date: string): string {
	const moment = momentOnUkClock({ date, time: midnight });
	if (moment === null) throw new Error(`No UK midnight on ${date}`);
	return moment.toISOString();
}

/** The week, Monday to Sunday UK time, that the date falls in. */
export function reviewWeekOf(date: string): ReviewWeek {
	const monday = weekStartOf(date);
	const nextMonday = addWeeks(monday, 1);
	return { monday, sunday: addDays(monday, daysFromMondayToSunday), from: ukMidnightOf(monday), to: ukMidnightOf(nextMonday) };
}

/** The last full week before the one today falls in: the week reviewed on a Monday. */
export function lastFullWeek(today: string): ReviewWeek {
	return reviewWeekOf(addWeeks(today, -1));
}

/** The first Monday whose review is still kept: a week is kept as long as its calls, a year from its Monday. */
export function earliestKeptMonday(today: string): string {
	return weekStartOf(addDays(today, -callArchiveDays.kept + daysFromMondayToSunday));
}

/** Why a week asked for has no review, or null when it has one: a date in a full week still kept. */
export function weekRefusal(date: string, today: string): string | null {
	if (!isCalendarDate(date)) return 'The week is a date, such as 2026-11-30.';
	const monday = weekStartOf(date);
	const latest = lastFullWeek(today);
	if (monday > latest.monday) return `The week of ${monday} is not over yet: the latest full week starts on ${latest.monday}.`;
	const earliest = earliestKeptMonday(today);
	if (monday < earliest) return `A week's review is kept for ${callArchiveDays.kept} days: the earliest kept starts on ${earliest}.`;
	return null;
}

/** The Mondays of the weeks either side of this one that still have a review, or null where none does. */
export function neighbouringWeeks(week: ReviewWeek, today: string): { earlier: string | null; later: string | null } {
	const earlier = addWeeks(week.monday, -1);
	const later = addWeeks(week.monday, 1);
	return { earlier: weekRefusal(earlier, today) === null ? earlier : null, later: weekRefusal(later, today) === null ? later : null };
}
