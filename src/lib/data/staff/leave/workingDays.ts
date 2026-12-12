import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import { englandBankHolidays, lastYearWithKnownBankHolidays } from '$lib/data/serviceEnding/englandBankHolidays';
import { leaveLimits, wholeDays } from './leaveRules';
import type { DayPart } from './leaveRules';

const nextDay = 1;
const daysInWeek = 7;
const sundayFromDate = 0;

/** The day of the week, Monday 1 to Sunday 7. */
export function weekdayOf(isoDate: string): number {
	const weekday = new Date(`${isoDate}T00:00:00Z`).getUTCDay();
	if (weekday === sundayFromDate) return daysInWeek;
	return weekday;
}

/** Every day from the first to the last, both included. */
export function daysFrom(firstDay: string, lastDay: string): string[] {
	const days: string[] = [];
	for (let day = firstDay; day <= lastDay; day = isoDateDaysFrom(day, nextDay)) days.push(day);
	return days;
}

/** Whether the days fall inside the years whose bank holidays are known, so they can be counted. */
export function areBankHolidaysKnownTo(lastDay: string): boolean {
	return Number(lastDay.slice(0, 4)) <= lastYearWithKnownBankHolidays;
}

/** Whether the person works that day of the week and it is not a bank holiday. */
export function isLeaveDay(workingWeekdays: number[], day: string): boolean {
	const weekday = weekdayOf(day);
	if (!workingWeekdays.includes(weekday)) return false;
	return !englandBankHolidays.includes(day);
}

/** The days a request takes from the allowance: their working days in it, bank holidays skipped, a part day as a half. */
export function countLeaveDays(workingWeekdays: number[], firstDay: string, lastDay: string, dayPart: DayPart): number {
	const leaveDays = daysFrom(firstDay, lastDay).filter((day) => isLeaveDay(workingWeekdays, day)).length;
	if (dayPart === wholeDays) return leaveDays;
	return leaveDays * leaveLimits.halfDay;
}

/** The bank holidays between two days that fall on a day the person works. */
export function bankHolidaysWorked(workingWeekdays: number[], firstDay: string, lastDay: string): number {
	const inRange = englandBankHolidays.filter((day) => day >= firstDay && day <= lastDay);
	return inRange.filter((day) => workingWeekdays.includes(weekdayOf(day))).length;
}
