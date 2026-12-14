import { validateIsoDate } from '../isoDate';

/** The first and last days a VAT return covers. */
export type VatPeriod = { start: string; end: string };

const isoDateLength = 10;
const longestPeriodInMonths = 12;
const monthsInQuarter = 3;

/** The period as given, or why it is refused: two real days, the first no later than the last, and no longer than a year. */
export function validateVatPeriod(start: unknown, end: unknown): VatPeriod | string {
	const refusal = validateIsoDate('periodStart', start) ?? validateIsoDate('periodEnd', end);
	if (refusal !== null) return refusal;
	const period = { start: start as string, end: end as string };
	if (period.start > period.end) return `periodStart (${period.start}) is after periodEnd (${period.end}).`;
	const latestEnd = dayBeforeMonthsLater(period.start, longestPeriodInMonths);
	if (period.end > latestEnd) return `A VAT period is at most a year, so periodEnd is no later than ${latestEnd}; ${period.end} was given.`;
	return period;
}

/** Why the period's return cannot be marked filed yet: a return is filed only once its last day has passed. */
export function vatPeriodFilingRefusal(period: VatPeriod, today: string): string | null {
	if (period.end < today) return null;
	return `The period ends on ${period.end}, so its return can be marked filed from the day after.`;
}

/** The latest calendar quarter that has ended by the day: the period most returns are for. */
export function lastEndedQuarter(today: string): VatPeriod {
	const day = new Date(`${today}T00:00:00Z`);
	const quarterStartMonth = day.getUTCMonth() - (day.getUTCMonth() % monthsInQuarter) - monthsInQuarter;
	const start = new Date(Date.UTC(day.getUTCFullYear(), quarterStartMonth, 1)).toISOString().slice(0, isoDateLength);
	return { start, end: dayBeforeMonthsLater(start, monthsInQuarter) };
}

function dayBeforeMonthsLater(day: string, months: number): string {
	const later = new Date(`${day}T00:00:00Z`);
	later.setUTCMonth(later.getUTCMonth() + months);
	later.setUTCDate(later.getUTCDate() - 1);
	return later.toISOString().slice(0, isoDateLength);
}
