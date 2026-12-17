import { adminHoursBands, adminRoles } from '$lib/data/preOnboarding/tapCardChoices';
import type { Assumption } from './figure';
import type { AutomationLevel } from './officeTasks';

/** The working year a yearly cost is spread over to give an hour's cost. */
export const workingYear = { weeks: 46, hoursAWeek: 37.5 } as const;

export const monthsAYear = 12;

/** The fee a firm pays YBT, the lowest monthly fee on record (Nigel's figure for a Jewel portal, 26 Nov 2026). */
export const ybtMonthlyFee = 1000;

/** The share of a task's hours given back at each level: the system does nearly all, a person's approval keeps some. */
export const shareGivenBack: Record<AutomationLevel, number> = { doneBySystem: 0.9, approvedByPerson: 0.6, doneByPerson: 0 };

/** The hours a week taken from each band of question 7, its middle, and a fair figure for the open-ended top band. */
export const adminHoursMiddles: Record<(typeof adminHoursBands)[number], number> = {
	'Under 5': 3,
	'5-10': 7.5,
	'11-20': 15,
	'21-40': 30,
	'40+': 45
};

/**
 * The standard yearly cost of the role doing the admin, as James agreed on 17 Dec 2026 in place of asking a salary:
 * the meeting adjusts it.
 */
export const standardRoleCosts: Record<(typeof adminRoles)[number], number> = {
	'Me (the owner)': 60000,
	'Office manager': 32500,
	'Admin or receptionist': 25000,
	'Accounts or bookkeeper': 30000,
	'Shared between a few': 30000,
	Outsourced: 45000
};

export const skippedAdminHours: Assumption<string> = { value: '11-20', reason: 'a typical small firm, which the meeting can correct.' };

export const skippedRole: Assumption<string> = { value: 'Office manager', reason: 'the role that usually carries the office work.' };

export const softwareAskedLater =
	'Software spend is asked after the first terms are agreed, so nothing is counted as replaced until then.';
