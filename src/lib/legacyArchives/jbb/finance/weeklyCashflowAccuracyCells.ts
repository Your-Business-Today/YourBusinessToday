import { signedAmountOf, weekDayOf } from './weeklyCashflowFigures';
import type { AccuracyWeek } from './weeklyCashflowAccuracy';

const notYet = 'Not yet';

/** A week of the comparison by its Monday and how far out it was: "19 Oct 2026 · 1 out". */
export function accuracyWeekLabelOf({ weekStart, weeksOut }: AccuracyWeek): string {
	return `${weekDayOf(weekStart)} · ${weeksOut} out`;
}

/** An actual figure signed, or Not yet until the bank has said. */
export function pendingAmountOf(amount: number | null): string {
	if (amount === null) return notYet;
	return signedAmountOf(amount);
}

/** A miss is red when the bank came in below the forecast. */
export function missToneOf({ variance }: AccuracyWeek): 'plain' | 'negative' {
	return variance !== null && variance < 0 ? 'negative' : 'plain';
}
