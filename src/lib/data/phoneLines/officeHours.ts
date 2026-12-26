import { isBankHoliday } from '$lib/legacyArchives/jbb/projects/englandBankHolidays';
import { ukClockAt } from '$lib/data/ukClock';
import { isClosedOn } from './closureRules';
import type { PhoneLineClosure, PhoneLineRinging } from './phoneLine';

const Weekdays = { sunday: 0, saturday: 6 } as const;

function isWeekend(day: Date): boolean {
	const weekday = day.getUTCDay();
	return weekday === Weekdays.saturday || weekday === Weekdays.sunday;
}

/** Whether a date is a Monday to Friday that is not a bank holiday. */
export function isWorkingDay(date: string): boolean {
	const day = new Date(`${date}T00:00:00Z`);
	return !isWeekend(day) && !isBankHoliday(day);
}

/** Whether the team is rung at a moment: a call-out line's at any hour on a day it is not closed, any other's while the office is open. */
export function isTeamRungAt(ringing: PhoneLineRinging, closures: PhoneLineClosure[], moment: Date): boolean {
	if (!ringing.isCallOutLine) return isOfficeOpen(ringing, closures, moment);
	return !isClosedOn(closures, ukClockAt(moment).date);
}

/** Whether the office is open at a moment: Monday to Friday, between its hours on a UK clock, not a bank holiday and not a day the line is closed. */
export function isOfficeOpen(ringing: PhoneLineRinging, closures: PhoneLineClosure[], moment: Date): boolean {
	const clock = ukClockAt(moment);
	if (!isWorkingDay(clock.date) || isClosedOn(closures, clock.date)) return false;
	return clock.time >= ringing.opensAt && clock.time < ringing.closesAt;
}
