import { addDays, addWeeks, weekStartOf } from '$lib/data/calendarDays';
import { momentOnUkClock, ukClockAt } from '$lib/data/ukClock';

const midnight = '00:00';
const daysFromMondayToSunday = 6;

/** The week a scoreboard reports, Monday to Sunday on UK calendars, with the moments it opened and closed. */
export type ScoreboardWeek = { monday: string; sunday: string; startsAt: string; endsAt: string };

function ukMidnightOf(date: string): string {
	const moment = momentOnUkClock({ date, time: midnight });
	if (moment === null) throw new Error(`No UK midnight on ${date}`);
	return moment.toISOString();
}

/** The last whole week before the moment: the scoreboard sent on a Monday reports the week that ended at its midnight. */
export function lastWholeWeekBefore(moment: Date): ScoreboardWeek {
	const thisMonday = weekStartOf(ukClockAt(moment).date);
	const monday = addWeeks(thisMonday, -1);
	const sunday = addDays(monday, daysFromMondayToSunday);
	return { monday, sunday, startsAt: ukMidnightOf(monday), endsAt: ukMidnightOf(thisMonday) };
}
