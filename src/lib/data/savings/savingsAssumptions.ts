import { salaryBands } from '$lib/data/preOnboarding/preOnboardingQuestions';
import type { Assumption } from './figure';
import type { AutomationLevel } from './officeTasks';

/** The working year a salary is spread over to give an hour's cost. */
export const workingYear = { weeks: 46, hoursAWeek: 37.5 } as const;

export const monthsAYear = 12;

/** The fee a firm pays YBT, the lowest monthly fee on record (Nigel's figure for a Jewel portal, 26 Nov 2026). */
export const ybtMonthlyFee = 1000;

/** The share of a task's hours given back at each level: the system does nearly all, a person's approval keeps some. */
export const shareGivenBack: Record<AutomationLevel, number> = { doneBySystem: 0.9, approvedByPerson: 0.6, doneByPerson: 0 };

/** The middle of each salary band, as the hour's cost is worked out from it. */
export const salaryBandMiddles: Record<(typeof salaryBands)[number], number> = {
	'Under £25,000': 22000,
	'£25,000 to £35,000': 30000,
	'£35,000 to £45,000': 40000,
	'£45,000 to £60,000': 52500,
	'Over £60,000': 70000
};

const typicalOfficeWeek = 'a typical small firm, which the meeting can correct.';

/** The hours taken for a task the prospect left blank. */
export const skippedTaskHours: Record<string, Assumption<number>> = {
	bookingHours: { value: 4, reason: typicalOfficeWeek },
	quotingHours: { value: 4, reason: typicalOfficeWeek },
	invoicingHours: { value: 3, reason: typicalOfficeWeek },
	paperworkHours: { value: 4, reason: typicalOfficeWeek },
	customerUpdateHours: { value: 3, reason: typicalOfficeWeek },
	copyingHours: { value: 3, reason: typicalOfficeWeek }
};

export const skippedSalaryBand: Assumption<string> = { value: '£25,000 to £35,000', reason: 'the usual band for an office manager or administrator.' };

export const skippedSpend: Assumption<number> = { value: 0, reason: 'nothing is counted as replaced that they did not tell us they pay for.' };
