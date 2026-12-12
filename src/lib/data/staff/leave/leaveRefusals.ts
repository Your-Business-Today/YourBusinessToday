import { dayParts, leaveLimits as limits } from './leaveRules';

/** Why holiday settings, an allowance or a request are refused, each naming its field and the limit its column holds. */
export const leaveFieldRefusals = {
	leaveYearStartMonth: `leaveYearStartMonth is a whole number from 1 to ${limits.monthsInYear}.`,
	leaveYearStartDay: `leaveYearStartDay is a whole number from 1 to ${limits.lastStartDayOfMonth}.`,
	fullTimeAllowanceDays: `fullTimeAllowanceDays is from 0 to ${limits.mostAllowanceDays}, in half days.`,
	areBankHolidaysIncluded: 'areBankHolidaysIncluded is true when bank holidays come out of the allowance, false when they are on top.',
	mostDaysCarriedOver: `mostDaysCarriedOver is from 0 to ${limits.mostCarriedDays}, in half days.`,
	allowanceDays: `allowanceDays is from 0 to ${limits.mostAllowanceDays}, in half days.`,
	reason: `reason is required, at most ${limits.reason} characters.`,
	optionalReason: `reason is at most ${limits.reason} characters.`,
	note: `note is at most ${limits.note} characters.`,
	dayPart: `dayPart must be one of ${dayParts.join(', ')}.`,
	lastBeforeFirst: 'lastDay cannot be before firstDay.',
	partDayOverDays: 'A morning or an afternoon is one day: give the same firstDay and lastDay.',
	leaveRequestId: 'leaveRequestId is the id of a request, as read_staff_leave gives it.',
	decision: 'decision must be approved or refused.'
} as const;

/** Why holiday cannot be kept as asked, once its fields fit. */
export const leaveRefusals = {
	notADirector: 'Only a sitting director sets how the organisation counts holiday and a person’s own allowance.',
	notTheirsToAsk: 'Only the person themselves, or a sitting director, asks for their holiday.',
	notTheirsToDecide: 'Only their line manager or a sitting director decides a person’s holiday.',
	notTheirsToWithdraw: 'Only the person themselves withdraws their own request. An approver cancels it instead.',
	notAYearStart: 'leaveYearStart must be the first day of one of the organisation’s leave years, as read_staff_leave gives it.',
	outsideEmployment: 'The days asked for fall before they started or after they leave.',
	acrossLeaveYears: 'A request stays inside one leave year. Ask for the days in each year separately.',
	noWorkingDays: 'None of those days is a working day for them, so there is nothing to take.',
	overlaps: 'They already have holiday waiting or approved on some of those days.',
	overBalance: 'That is more than the days they have left this leave year.',
	unknownBankHolidays: 'Those days fall past the years whose bank holidays are known, so they cannot be counted yet.',
	noSuchRequest: 'No request of that id is on a record you can read.',
	notWaiting: 'Only a request still waiting is approved or refused.',
	alreadyOver: 'Only a request waiting or approved, whose first day has not passed, is withdrawn or cancelled.'
} as const;
