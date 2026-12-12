import { describe, expect, it } from 'vitest';
import { validateLeaveAsked, validateLeaveSettings } from './validateLeave';
import { checkWorkingWeekdays, workingWeekdaysRefusal } from './workingWeekdays';
import { leaveFieldRefusals } from './leaveRefusals';

describe('checking holiday input against its columns', () => {
	it('takes settings from a form or the connector alike', () => {
		const fromForm = {
			leaveYearStartMonth: '4',
			leaveYearStartDay: '6',
			fullTimeAllowanceDays: '25',
			areBankHolidaysIncluded: 'false',
			mostDaysCarriedOver: '5'
		};
		expect(validateLeaveSettings(fromForm)).toEqual({
			leaveYearStartMonth: 4,
			leaveYearStartDay: 6,
			fullTimeAllowanceDays: 25,
			areBankHolidaysIncluded: false,
			mostDaysCarriedOver: 5
		});
		expect(validateLeaveSettings({ ...fromForm, leaveYearStartDay: 29 })).toBe(leaveFieldRefusals.leaveYearStartDay);
		expect(validateLeaveSettings({ ...fromForm, fullTimeAllowanceDays: 25.3 })).toBe(leaveFieldRefusals.fullTimeAllowanceDays);
	});

	it('refuses a part day over several days and a last day before the first', () => {
		expect(validateLeaveAsked({ firstDay: '2027-03-22', lastDay: '2027-03-23', dayPart: 'morning' })).toBe(leaveFieldRefusals.partDayOverDays);
		expect(validateLeaveAsked({ firstDay: '2027-03-22', lastDay: '2027-03-21' })).toBe(leaveFieldRefusals.lastBeforeFirst);
		expect(validateLeaveAsked({ firstDay: '2027-03-22', lastDay: '2027-03-22' })).toEqual({
			firstDay: '2027-03-22',
			lastDay: '2027-03-22',
			dayPart: 'whole',
			note: ''
		});
	});

	it('reads working weekdays as a list or as ticked boxes, and refuses repeats and strangers', () => {
		expect(checkWorkingWeekdays(['3', '1'])).toEqual({ value: [1, 3] });
		expect(checkWorkingWeekdays(undefined)).toEqual({ value: [1, 2, 3, 4, 5] });
		expect(checkWorkingWeekdays([1, 1])).toEqual({ refusal: workingWeekdaysRefusal });
		expect(checkWorkingWeekdays([8])).toEqual({ refusal: workingWeekdaysRefusal });
		expect(checkWorkingWeekdays([])).toEqual({ refusal: workingWeekdaysRefusal });
	});
});
