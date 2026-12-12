import { leaveLimits } from './leaveRules';

/** How an organisation counts holiday: when its leave year starts, a five-day week's allowance, bank holidays, carry over. */
export type LeaveSettings = {
	leaveYearStartMonth: number;
	leaveYearStartDay: number;
	fullTimeAllowanceDays: number;
	areBankHolidaysIncluded: boolean;
	mostDaysCarriedOver: number;
};

/** The settings until a director saves their own: a calendar leave year, the statutory 28 days with bank holidays in, nothing carried. */
export const defaultLeaveSettings: LeaveSettings = {
	leaveYearStartMonth: 1,
	leaveYearStartDay: 1,
	fullTimeAllowanceDays: leaveLimits.statutoryCapDays,
	areBankHolidaysIncluded: true,
	mostDaysCarriedOver: 0
};

export const leaveSettingFields = [
	'leaveYearStartMonth',
	'leaveYearStartDay',
	'fullTimeAllowanceDays',
	'areBankHolidaysIncluded',
	'mostDaysCarriedOver'
] as const satisfies readonly (keyof LeaveSettings)[];
