import { daysBetween } from '$lib/data/demo/demoDates';
import { leaveLimits as limits } from './leaveRules';
import type { LeaveSettings } from './leaveSettings';
import type { LeaveYear } from './leaveYear';

/** What the allowance is worked out from: the person's working week and the days they are employed. */
export type LeavePerson = {
	workingWeekdays: number[];
	workingDaysPerWeek: number;
	startDate: string;
	leavingDate: string | null;
};

const halvesInADay = 2;
const sameDay = 1;

/** The share of the leave year the person is employed for, from 0 to 1, for a starter or a leaver. */
export function shareOfYearEmployed(person: LeavePerson, year: LeaveYear): number {
	const from = person.startDate > year.start ? person.startDate : year.start;
	const leavingDate = person.leavingDate ?? year.end;
	const to = leavingDate < year.end ? leavingDate : year.end;
	if (from > to) return 0;
	return (daysBetween(from, to) + sameDay) / (daysBetween(year.start, year.end) + sameDay);
}

export function roundUpToHalfDay(days: number): number {
	return Math.ceil(days * halvesInADay - Number.EPSILON) / halvesInADay;
}

/** The pro-rata allowance: a five-day week's allowance, scaled to their working week and the share of the year employed. */
export function proRataAllowance(settings: LeaveSettings, person: LeavePerson, year: LeaveYear): number {
	const weekShare = person.workingDaysPerWeek / limits.fullTimeWorkingDays;
	return roundUpToHalfDay(settings.fullTimeAllowanceDays * weekShare * shareOfYearEmployed(person, year));
}

/** The least the law allows: 5.6 working weeks, at most 28 days, for the share of the year employed. */
export function statutoryMinimum(person: LeavePerson, year: LeaveYear): number {
	const fullYear = Math.min(limits.statutoryWeeks * person.workingDaysPerWeek, limits.statutoryCapDays);
	return fullYear * shareOfYearEmployed(person, year);
}
