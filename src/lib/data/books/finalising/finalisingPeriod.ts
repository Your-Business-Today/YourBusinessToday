import { isDayBeforeYearStart, type FinancialYear } from '../financialYear';
import { describeMonth, monthEnd, monthOfDay, monthStart, shiftMonth, validateMonthKey, type MonthKey } from '../monthKey';

/** The lengths of period a director finalises. */
export const PeriodKinds = { month: 'month', quarter: 'quarter', year: 'year' } as const;
export type PeriodKind = (typeof PeriodKinds)[keyof typeof PeriodKinds];
export const periodKinds: PeriodKind[] = Object.values(PeriodKinds);

/** A period to finalise: how long it is, the month it ends with, and its first and last days. */
export type FinalisingPeriod = { kind: PeriodKind; lastMonth: MonthKey; start: string; end: string };

const monthsInQuarter = 3;
const monthsInYear = 12;
const quarterStartsBack = 1 - monthsInQuarter;

const isPeriodKind = (candidate: unknown): candidate is PeriodKind => (periodKinds as unknown[]).includes(candidate);

/** How many months into its financial year a month is, counting the start month as the first. */
function monthOfFinancialYear(month: MonthKey, startMonth: number): number {
	const [, calendarMonth] = month.split('-').map(Number);
	return ((calendarMonth - startMonth + monthsInYear) % monthsInYear) + 1;
}

function quarterOf(lastMonth: MonthKey, financialYear: FinancialYear): FinalisingPeriod | string {
	const isQuarterEnd = monthOfFinancialYear(lastMonth, financialYear.startMonth) % monthsInQuarter === 0;
	if (!isQuarterEnd) return `${describeMonth(lastMonth)} does not end a quarter of the financial year, which starts in month ${financialYear.startMonth}.`;
	return { kind: PeriodKinds.quarter, lastMonth, start: monthStart(shiftMonth(lastMonth, quarterStartsBack)), end: monthEnd(lastMonth) };
}

function yearOf(lastMonth: MonthKey, financialYear: FinancialYear): FinalisingPeriod | string {
	const end = monthEnd(lastMonth);
	const { firstPeriod, startMonth } = financialYear;
	if (firstPeriod !== null && end === firstPeriod.end) return { kind: PeriodKinds.year, lastMonth, start: firstPeriod.start, end };
	if (!isDayBeforeYearStart(end, startMonth)) return `${describeMonth(lastMonth)} does not end a financial year, which starts in month ${startMonth}.`;
	return { kind: PeriodKinds.year, lastMonth, start: monthStart(shiftMonth(lastMonth, 1 - monthsInYear)), end };
}

/** The period asked for, or why it is refused: a kind it knows, a month written as 2026-11 that has ended, ending the kind. */
export function finalisingPeriodOf(kind: unknown, lastMonth: unknown, financialYear: FinancialYear, today: string): FinalisingPeriod | string {
	if (!isPeriodKind(kind)) return `periodKind is one of ${periodKinds.join(', ')}; ${JSON.stringify(kind)} was given.`;
	const monthRefusal = validateMonthKey('lastMonth', lastMonth);
	if (monthRefusal !== null) return monthRefusal;
	const month = lastMonth as MonthKey;
	if (month >= monthOfDay(today)) return `lastMonth must have ended to be finalised; ${month} has not, as today is ${today}.`;
	if (kind === PeriodKinds.quarter) return quarterOf(month, financialYear);
	if (kind === PeriodKinds.year) return yearOf(month, financialYear);
	return { kind, lastMonth: month, start: monthStart(month), end: monthEnd(month) };
}

const periodOpenings: Record<PeriodKind, string> = { month: '', quarter: 'The quarter to ', year: 'The year to ' };

/** The period as a person says it: November 2026, the quarter to November 2026, the year to March 2026. */
export function describePeriod(period: { kind: PeriodKind; end: string }): string {
	const month = describeMonth(monthOfDay(period.end));
	return `${periodOpenings[period.kind]}${month}`;
}
