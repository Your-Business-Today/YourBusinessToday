import type { CashflowWeek } from '../weeks/cashflowWeeks';

/**
 * The thirteen weeks as the grid stood in the week a snapshot was taken, kept and never rewritten: the Monday of that
 * week, which is its first week, the day it was taken, the cash at bank it starts from and each week. Proposed money
 * is kept apart in each week and left out of its figures, so a snapshot forecasts only money already in hand or agreed.
 */
export type CashflowSnapshot = { id: string; weekOf: string; takenOn: string; openingBalance: number; weeks: CashflowWeek[] };

/** Whether a snapshot counts proposed money in its figures: never, so each is scored on what was firm when it was taken. */
export const isSnapshotCountingProposed = false;

/** The week a snapshot forecast for the week it was taken in: its first. */
export function firstWeekOf(snapshot: CashflowSnapshot): CashflowWeek {
	const [firstWeek] = snapshot.weeks;
	return firstWeek;
}
