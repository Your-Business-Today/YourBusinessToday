import { describe, expect, it } from 'vitest';
import { countLeaveDays, bankHolidaysWorked } from './workingDays';
import { leaveYearOf, isLeaveYearStart } from './leaveYear';
import { proRataAllowance, statutoryMinimum } from './leaveAllowance';
import { doLeaveDaysOverlap } from './leaveRequest';
import { defaultLeaveSettings } from './leaveSettings';

const mondayToFriday = [1, 2, 3, 4, 5];
const aprilYear = { ...defaultLeaveSettings, leaveYearStartMonth: 4, leaveYearStartDay: 6 };
const calendar2027 = { start: '2027-01-01', end: '2027-12-31' };

describe('counting days off', () => {
	it('counts only their working days and skips bank holidays', () => {
		expect(countLeaveDays(mondayToFriday, '2027-03-22', '2027-04-02', 'whole')).toBe(8);
		expect(countLeaveDays([1, 3], '2027-03-22', '2027-04-02', 'whole')).toBe(3);
	});

	it('counts a morning as half a day, and nothing on a day they do not work', () => {
		expect(countLeaveDays(mondayToFriday, '2027-03-23', '2027-03-23', 'morning')).toBe(0.5);
		expect(countLeaveDays(mondayToFriday, '2027-03-27', '2027-03-27', 'afternoon')).toBe(0);
	});

	it('finds the bank holidays that fall on their working days', () => {
		expect(bankHolidaysWorked(mondayToFriday, calendar2027.start, calendar2027.end)).toBe(8);
		expect(bankHolidaysWorked([2, 3, 4], calendar2027.start, calendar2027.end)).toBe(1);
	});
});

describe('the leave year', () => {
	it('starts on the day the organisation chose', () => {
		expect(leaveYearOf(aprilYear, '2027-04-05')).toEqual({ start: '2026-04-06', end: '2027-04-05' });
		expect(leaveYearOf(aprilYear, '2027-04-06')).toEqual({ start: '2027-04-06', end: '2028-04-05' });
		expect(isLeaveYearStart(aprilYear, '2027-04-06')).toBe(true);
		expect(isLeaveYearStart(aprilYear, '2027-04-07')).toBe(false);
	});
});

describe('the allowance', () => {
	const fullYearPerson = { workingWeekdays: mondayToFriday, workingDaysPerWeek: 5, startDate: '2020-01-01', leavingDate: null };

	it('is pro rata to their working week, rounded up to the half day', () => {
		expect(proRataAllowance(defaultLeaveSettings, fullYearPerson, calendar2027)).toBe(28);
		expect(proRataAllowance(defaultLeaveSettings, { ...fullYearPerson, workingDaysPerWeek: 3 }, calendar2027)).toBe(17);
	});

	it('is pro rata to the part of the year a starter is employed', () => {
		const starter = { ...fullYearPerson, startDate: '2027-07-03' };
		expect(proRataAllowance(defaultLeaveSettings, starter, calendar2027)).toBe(14);
	});

	it('knows the statutory 5.6 weeks, capped at 28 days', () => {
		expect(statutoryMinimum({ ...fullYearPerson, workingDaysPerWeek: 6 }, calendar2027)).toBe(28);
		expect(statutoryMinimum({ ...fullYearPerson, workingDaysPerWeek: 3 }, calendar2027)).toBeCloseTo(16.8);
	});
});

describe('requests that clash', () => {
	it('lets a morning and an afternoon of one day stand together, but nothing else that shares a day', () => {
		const morning = { firstDay: '2027-03-23', lastDay: '2027-03-23', dayPart: 'morning' } as const;
		const afternoon = { ...morning, dayPart: 'afternoon' } as const;
		const week = { firstDay: '2027-03-22', lastDay: '2027-03-26', dayPart: 'whole' } as const;
		expect(doLeaveDaysOverlap(morning, afternoon)).toBe(false);
		expect(doLeaveDaysOverlap(morning, morning)).toBe(true);
		expect(doLeaveDaysOverlap(morning, week)).toBe(true);
	});
});
