import { balanceOf, dayOf } from './weeklyCashflowFigures';
import type { WeeklyCashflowSnapshot } from './weeklyCashflowSnapshot';

/** How far out a forecast is compared: the portal's three choices, four weeks first. */
export const weeksOutChoices = [4, 8, 12] as const;

/** One week of a stored forecast set beside what the bank did; the actual figures are none until the Monday after it. */
export type AccuracyWeek = {
	weekStart: string;
	weeksOut: number;
	forecastIn: number;
	forecastOut: number;
	forecastNet: number;
	actualNet: number | null;
	forecastClosing: number | null;
	actualClosing: number | null;
	variance: number | null;
};

const dayLength = 24 * 60 * 60 * 1000;
const weekLength = 7 * dayLength;

/** The weeks out the page was asked for, else four. */
export function weeksOutOf(asked: string | null): number {
	const choice = weeksOutChoices.find((weeksOut) => String(weeksOut) === asked);
	return choice ?? weeksOutChoices[0];
}

/** A snapshot's first weeks set beside the bank: a week's actual closing is the opening balance the next Monday's snapshot found. */
export function accuracyWeeksOf(snapshot: WeeklyCashflowSnapshot, snapshots: WeeklyCashflowSnapshot[], weeksOut: number): AccuracyWeek[] {
	const openingByDay = new Map(snapshots.map(({ weekStart, openingBalance }) => [dayOf(weekStart), openingBalance]));
	const weekStarts = snapshot.cellStarts.slice(0, Math.min(weeksOut, snapshot.laterIndex));
	return weekStarts.map((weekStart, index) => accuracyWeekOf(snapshot, index, weekStart, openingByDay));
}

/** The sentence under the comparison: how far the closing balance missed at the furthest week, and on average. */
export function accuracySummaryOf(weeks: AccuracyWeek[], weeksOut: number): string {
	const known = weeks.filter(({ variance }) => variance !== null);
	const furthestWeek = weeks.at(-1);
	const furthest = furthestWeek === undefined ? null : furthestWeek.variance;
	const missedBy = furthest === null ? '— (not yet known)' : balanceOf(Math.abs(furthest));
	const averageMiss = known.reduce((total, { variance }) => total + Math.abs(variance ?? 0), 0) / known.length;
	const onAverage = known.length === 0 ? '—' : balanceOf(averageMiss);
	const sentence = `Closing balance ${weeksOut} weeks out missed by ${missedBy}, on average by ${onAverage} a week.`;
	const isComplete = known.length === weeks.length;
	if (isComplete) return sentence;
	return `${sentence} Weeks still to come read Not yet; each is filled in by the Monday after it.`;
}

function accuracyWeekOf(snapshot: WeeklyCashflowSnapshot, index: number, weekStart: string, openingByDay: Map<string, number | null>): AccuracyWeek {
	const { bands, netByCell, closingByCell } = snapshot;
	const forecastIn = bands.filter(({ isCashIn }) => isCashIn).reduce((total, { totalsByCell }) => total + (totalsByCell[index] ?? 0), 0);
	const forecastOut = bands.filter(({ isCashIn }) => !isCashIn).reduce((total, { totalsByCell }) => total + (totalsByCell[index] ?? 0), 0);
	const nextMonday = mondayAfter(dayOf(weekStart));
	const actualOpening = openingByDay.get(dayOf(weekStart)) ?? null;
	const actualClosing = openingByDay.get(nextMonday) ?? null;
	const forecastClosing = closingByCell?.[index] ?? null;
	const actualNet = actualOpening === null || actualClosing === null ? null : actualClosing - actualOpening;
	const variance = actualClosing === null || forecastClosing === null ? null : actualClosing - forecastClosing;
	const weeksOut = index + 1;
	return { weekStart, weeksOut, forecastIn, forecastOut, forecastNet: netByCell[index] ?? 0, actualNet, forecastClosing, actualClosing, variance };
}

function mondayAfter(monday: string): string {
	const start = Date.parse(`${monday}T00:00:00Z`);
	const next = new Date(start + weekLength);
	return dayOf(next.toISOString());
}
