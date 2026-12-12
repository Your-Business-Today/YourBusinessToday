import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import type { LeaveSettings } from './leaveSettings';

/** One leave year: its first and its last day. */
export type LeaveYear = { start: string; end: string };

const dayBefore = -1;

function startInCalendarYear(settings: LeaveSettings, year: number): string {
	const month = String(settings.leaveYearStartMonth).padStart(2, '0');
	const day = String(settings.leaveYearStartDay).padStart(2, '0');
	return `${year}-${month}-${day}`;
}

function yearStartingIn(settings: LeaveSettings, year: number): LeaveYear {
	const start = startInCalendarYear(settings, year);
	const nextStart = startInCalendarYear(settings, year + 1);
	return { start, end: isoDateDaysFrom(nextStart, dayBefore) };
}

/** The leave year a day falls in. */
export function leaveYearOf(settings: LeaveSettings, day: string): LeaveYear {
	const calendarYear = Number(day.slice(0, 4));
	const yearStartingThisCalendarYear = yearStartingIn(settings, calendarYear);
	if (day >= yearStartingThisCalendarYear.start) return yearStartingThisCalendarYear;
	return yearStartingIn(settings, calendarYear - 1);
}

/** The leave year before the one given. */
export function leaveYearBefore(settings: LeaveSettings, year: LeaveYear): LeaveYear {
	return leaveYearOf(settings, isoDateDaysFrom(year.start, dayBefore));
}

/** Whether the day is the first day of one of the organisation's leave years. */
export function isLeaveYearStart(settings: LeaveSettings, day: string): boolean {
	return leaveYearOf(settings, day).start === day;
}
