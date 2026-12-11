/** A month counted from year zero, so months can be stepped through without a calendar: 2026 March is 2026 × 12 + 2. */
export type MonthCount = number;

const monthsInAYear = 12;
const isoDateLength = 10;

export function monthCountOf(isoDate: string): MonthCount {
	const [year, month] = isoDate.split('-').map(Number);
	return year * monthsInAYear + month - 1;
}

export function monthNumberOf(monthCount: MonthCount): number {
	return (monthCount % monthsInAYear) + 1;
}

/** The given day of the month as YYYY-MM-DD; day 0 is the last day of the month before. */
export function dayOfMonth(monthCount: MonthCount, day: number): string {
	const year = Math.floor(monthCount / monthsInAYear);
	const monthIndex = monthCount % monthsInAYear;
	return new Date(Date.UTC(year, monthIndex, day)).toISOString().slice(0, isoDateLength);
}

export function lastDayOfMonth(monthCount: MonthCount): string {
	return dayOfMonth(monthCount + 1, 0);
}

/** Every month from the first to the last, both included. */
export function monthsBetween(first: MonthCount, last: MonthCount): MonthCount[] {
	return Array.from({ length: Math.max(0, last - first + 1) }, (_, offset) => first + offset);
}
