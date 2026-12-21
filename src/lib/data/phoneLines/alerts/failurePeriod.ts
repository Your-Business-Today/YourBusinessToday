import { addDays } from '$lib/data/calendarDays';
import { isCalendarDate } from '$lib/data/calendarDate';
import { momentOnUkClock } from '$lib/data/ukClock';
import { callArchiveDays } from '../archivedCall';

/** The days a failure summary covers, first to last inclusive on the UK clock, and the moments it starts and ends. */
export type FailurePeriod = { firstDay: string; lastDay: string; from: string; to: string };

/** The address parts that name the period, by its first and last days. */
export const failurePeriodQueryKeys = { firstDay: 'from', lastDay: 'to' } as const;

/** The days the summary covers when none are asked for: the last thirty, today among them. */
export const defaultFailureDays = 30;

const midnight = '00:00';

function ukMidnightOf(day: string): string {
	const moment = momentOnUkClock({ date: day, time: midnight });
	if (moment === null) throw new Error(`No UK midnight on ${day}`);
	return moment.toISOString();
}

function refusalOf(firstDay: string, lastDay: string, today: string): string | null {
	if (!isCalendarDate(firstDay) || !isCalendarDate(lastDay)) return 'The first and last days are dates, such as 2026-11-01.';
	if (lastDay < firstDay) return 'The last day cannot come before the first.';
	const earliestKept = addDays(today, -callArchiveDays.kept);
	return firstDay < earliestKept ? `Calls are kept for ${callArchiveDays.kept} days: the earliest day kept is ${earliestKept}.` : null;
}

/** The period asked for, the last thirty days when none is, or the sentence saying why it cannot be read. */
export function failurePeriodOf(firstAsked: string | null, lastAsked: string | null, today: string): FailurePeriod | string {
	const lastDay = lastAsked ?? today;
	const firstDay = firstAsked ?? addDays(lastDay, 1 - defaultFailureDays);
	const refusal = refusalOf(firstDay, lastDay, today);
	if (refusal !== null) return refusal;
	return { firstDay, lastDay, from: ukMidnightOf(firstDay), to: ukMidnightOf(addDays(lastDay, 1)) };
}
