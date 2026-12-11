import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import { sumMoney } from '../../money';
import type { CashflowWeek } from '../weeks/cashflowWeeks';
import type { BankWeek } from './bankWeeks';
import { firstWeekOf, type CashflowSnapshot } from './cashflowSnapshot';

const lastDayOffset = 6;
const fullScore = 100;
const noScore = 0;

/** A finished week: what its snapshot forecast, what the bank shows and how close the one came to the other. */
export type WeekAgainstActual = { weekOf: string; snapshotId: string; forecast: CashflowWeek; actual: BankWeek; score: number };

/**
 * How close a week's forecast came to the bank, out of 100: the gap between the forecast net and the bank's net, as a
 * share of the money that moved, forecast or real, whichever is more, taken from 100. A week where nothing was forecast
 * and nothing moved scores 100; a gap as large as everything that moved scores 0.
 */
export function scoreOf(forecast: CashflowWeek, actual: BankWeek): number {
	const moved = Math.max(sumMoney([forecast.moneyIn, forecast.moneyOut]), sumMoney([actual.moneyIn, actual.moneyOut]));
	if (moved === 0) return fullScore;
	const gap = Math.abs(forecast.net - actual.net);
	return Math.max(noScore, Math.round(fullScore - (fullScore * gap) / moved));
}

/** The Mondays of the weeks that ended before the day given, from the snapshots kept, latest first. */
export function finishedWeeksOf(snapshots: CashflowSnapshot[], today: string): string[] {
	return snapshots.map((snapshot) => snapshot.weekOf).filter((weekOf) => isoDateDaysFrom(weekOf, lastDayOffset) < today);
}

/** Each finished week set against the bank, from the snapshot taken in it, latest first. */
export function weeksAgainstActual(snapshots: CashflowSnapshot[], bankWeeks: BankWeek[], today: string): WeekAgainstActual[] {
	const finished = new Set(finishedWeeksOf(snapshots, today));
	return snapshots
		.filter((snapshot) => finished.has(snapshot.weekOf))
		.flatMap((snapshot) => {
			const actual = bankWeeks.find((week) => week.weekOf === snapshot.weekOf);
			if (actual === undefined) return [];
			const forecast = firstWeekOf(snapshot);
			return [{ weekOf: snapshot.weekOf, snapshotId: snapshot.id, forecast, actual, score: scoreOf(forecast, actual) }];
		})
		.sort((first, second) => second.weekOf.localeCompare(first.weekOf));
}
