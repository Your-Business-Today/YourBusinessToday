import { isoDateDaysFrom } from '$lib/data/demo/demoDates';

/** How many weeks the weekly grid looks ahead, the week it is read in first. */
export const forecastWeekCount = 13;

const daysInWeek = 7;
const sundayIndex = 0;

/** The Monday of the week a day falls in. */
export function mondayOf(isoDate: string): string {
	const weekday = new Date(`${isoDate}T00:00:00Z`).getUTCDay();
	const daysSinceMonday = weekday === sundayIndex ? daysInWeek - 1 : weekday - 1;
	return isoDateDaysFrom(isoDate, -daysSinceMonday);
}

/** The Monday of each week the grid covers, from the week of the day given. */
export function forecastWeeksFrom(asAt: string): string[] {
	const firstMonday = mondayOf(asAt);
	return Array.from({ length: forecastWeekCount }, (_, offset) => isoDateDaysFrom(firstMonday, offset * daysInWeek));
}

/** The last day the grid covers: the Sunday ending its last week. */
export function lastDayOfWeeks(weeks: string[]): string {
	return isoDateDaysFrom(weeks.at(-1) as string, daysInWeek - 1);
}
