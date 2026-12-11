import { formatBritishDate, formatBritishDateTime } from '$lib/data/britishDate';
import type { PeriodKind } from './finalisingPeriod';
import { describePeriod } from './finalisingPeriod';
import type { KeptStatements } from './keptStatements';

/** A period as it was finalised: which days, by whom and when. */
export type FinalisedPeriodSummary = { id: string; kind: PeriodKind; start: string; end: string; finalisedByName: string; finalisedAt: string };

/** A finalised period with the statements it keeps. */
export type FinalisedPeriod = FinalisedPeriodSummary & { statements: KeptStatements };

/** One line for a finalised period: what it covers, and who finalised it when. */
export function finalisedPeriodWords(period: FinalisedPeriodSummary): string {
	const { start, end, finalisedByName, finalisedAt } = period;
	const days = `${formatBritishDate(start)} to ${formatBritishDate(end)}`;
	return `${describePeriod(period)} (${days}), finalised by ${finalisedByName} at ${formatBritishDateTime(finalisedAt)}`;
}

/** The latest period first. */
export function newestFirst<Period extends FinalisedPeriodSummary>(periods: Period[]): Period[] {
	return [...periods].sort((first, second) => second.end.localeCompare(first.end) || second.finalisedAt.localeCompare(first.finalisedAt));
}
