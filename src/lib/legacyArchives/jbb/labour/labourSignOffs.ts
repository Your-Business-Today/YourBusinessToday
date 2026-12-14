import { cardDayOf, observedMomentOf } from '../progress/progressDates';
import { keptDayOf } from './labourFigures';
import { weekHeadingOf } from './labourWeeks';

/** One week of a worker's signed off, as the portal's LabourWeekSignOffs table kept it. */
export type LabourSignOff = { key: string; workerName: string; week: string; weekStart: string; signedOffBy: string; signedOffAt: string };

/** A sign-off from its archived row; the reader names the worker. */
export function labourSignOffOf(fields: Record<string, string>, workerNames: Map<string, string>): LabourSignOff {
	const weekStart = keptDayOf(fields.WeekStart);
	const workerId = fields.WorkerId ?? '';
	return {
		key: `${workerId}:${weekStart}`,
		workerName: workerNames.get(workerId) ?? workerId,
		week: weekHeadingOf(weekStart),
		weekStart,
		signedOffBy: fields.SignedOffByEmail ?? '',
		signedOffAt: observedMomentOf(fields.SignedOffAt ?? '') || cardDayOf(fields.SignedOffAt ?? '')
	};
}

/** The sign-offs filed against a month, week by week, then by worker. */
export function signOffsOfMonth(signOffRows: Record<string, string>[], monthStart: string, workerNames: Map<string, string>): LabourSignOff[] {
	const ofMonth = signOffRows.filter((fields) => keptDayOf(fields.MonthStart) === monthStart);
	return ofMonth
		.map((fields) => labourSignOffOf(fields, workerNames))
		.sort((first, second) => first.weekStart.localeCompare(second.weekStart) || first.workerName.localeCompare(second.workerName));
}
