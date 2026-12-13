import { isBankHoliday } from './englandBankHolidays';
import { addDays, addMonths, daysBetween, daysInMonth, isWeekend, utcDay, utcDayOf } from './utcDays';

/**
 * When a project's next valuation was due, read as the old portal read it: the date set is the anchor, and with a
 * cycle the newest locked claim covers the latest due date up to a week after it, so the next one is the step after.
 */
const Cycles = { none: '0', fortnightly: '1', fourWeekly: '2', monthly: '3', threeWeekly: '4', lastWeekOfMonth: '5' } as const;
const earlyLockWindowDays = 7;
const daysInLastWeek = 7;
const monthsInYear = 12;
const cycleDays: Record<string, number> = { [Cycles.fortnightly]: 14, [Cycles.threeWeekly]: 21, [Cycles.fourWeekly]: 28 };

export function nextValuationDue(anchor: string, cycle: string, lastLockedAt: string): Date | null {
	if (anchor === '') return null;
	const anchorDay = utcDayOf(anchor);
	const hasNoCycle = cycle === Cycles.none || cycle === '';
	if (hasNoCycle || lastLockedAt === '') return anchorDay;
	const lockCovers = addDays(utcDayOf(lastLockedAt), earlyLockWindowDays);
	const coveredStep = latestStepOnOrBefore(anchorDay, cycle, lockCovers);
	const following = step(anchorDay, cycle, coveredStep + 1);
	return following > anchorDay ? following : anchorDay;
}

/** A job valued in the last week of the month: the first of the month's last seven days, back to a working day. */
export function lastWeekValuationDay(dayOfTheMonth: Date): Date {
	const year = dayOfTheMonth.getUTCFullYear();
	const monthIndex = dayOfTheMonth.getUTCMonth();
	let day = utcDay(year, monthIndex, daysInMonth(year, monthIndex) - daysInLastWeek + 1);
	while (isWeekend(day) || isBankHoliday(day)) day = addDays(day, -1);
	return day;
}

function latestStepOnOrBefore(anchorDay: Date, cycle: string, target: Date): number {
	if (isMonthly(cycle)) return latestMonthOnOrBefore(anchorDay, cycle, target);
	return Math.floor(daysBetween(anchorDay, target) / daysOf(cycle));
}

function latestMonthOnOrBefore(anchorDay: Date, cycle: string, target: Date): number {
	const yearsApart = target.getUTCFullYear() - anchorDay.getUTCFullYear();
	const months = yearsApart * monthsInYear + target.getUTCMonth() - anchorDay.getUTCMonth();
	const isPastTarget = step(anchorDay, cycle, months) > target;
	return isPastTarget ? months - 1 : months;
}

const monthlySteps: Record<string, (anchorDay: Date, steps: number) => Date> = {
	[Cycles.monthly]: addMonths,
	[Cycles.lastWeekOfMonth]: (anchorDay, steps) => lastWeekValuationDay(addMonths(anchorDay, steps))
};

function step(anchorDay: Date, cycle: string, steps: number): Date {
	const monthlyStep = monthlySteps[cycle];
	if (monthlyStep !== undefined) return monthlyStep(anchorDay, steps);
	return addDays(anchorDay, steps * daysOf(cycle));
}

function isMonthly(cycle: string): boolean {
	return cycle === Cycles.monthly || cycle === Cycles.lastWeekOfMonth;
}

function daysOf(cycle: string): number {
	return cycleDays[cycle] ?? cycleDays[Cycles.fourWeekly];
}
