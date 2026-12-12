import { textField } from '../actionTypes';
import { dayParts, leaveLimits as limits } from '$lib/data/staff/leave/leaveRules';

const numberField = (description: string) => ({ type: 'number', description });

/** Every field the organisation's holiday settings hold, as the connector takes them; the same limits as the form and the columns. */
export const leaveSettingProperties = {
	leaveYearStartMonth: numberField(`The month the leave year starts, 1 to ${limits.monthsInYear}`),
	leaveYearStartDay: numberField(`The day of that month it starts, 1 to ${limits.lastStartDayOfMonth}`),
	fullTimeAllowanceDays: numberField(`Days of holiday a year for someone working five days a week, 0 to ${limits.mostAllowanceDays} in half days`),
	areBankHolidaysIncluded: { type: 'boolean', description: 'true when bank holidays come out of the allowance, false when they are on top' },
	mostDaysCarriedOver: numberField(`The most unused days carried into the next leave year, 0 to ${limits.mostCarriedDays} in half days`)
};

export const leaveSettingFieldNames = Object.keys(leaveSettingProperties);

export const allowanceProperties = {
	leaveYearStart: textField('The first day of the leave year it is for, as read_staff_leave gives it, such as 2027-01-01'),
	allowanceDays: numberField(`Their allowance for that year, 0 to ${limits.mostAllowanceDays} in half days`),
	reason: textField(`Why it differs from the pro-rata allowance, at most ${limits.reason} characters`)
};

export const askedLeaveProperties = {
	firstDay: textField('The first day off, as 2026-11-30'),
	lastDay: textField('The last day off, as 2026-11-30; the same as firstDay for one day'),
	dayPart: textField(`One of ${dayParts.join(', ')}; a morning or an afternoon is one day only. Leave out for whole days`),
	note: textField(`Anything the approver should know, at most ${limits.note} characters`)
};

export const leaveRequestField = textField('The request, as read_staff_leave or list_leave_waiting_for_me gives its id');

export const leaveReasonField = textField(`Why, at most ${limits.reason} characters; told to the person by email`);
