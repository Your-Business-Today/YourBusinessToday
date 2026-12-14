/** Calendar days as the portal kept them, at midnight UTC, so no clock's time zone moves a date. */
const millisecondsInDay = 86_400_000;
const isoDateLength = 10;

export const Weekdays = { sunday: 0, monday: 1, saturday: 6 } as const;

/** The day a moment falls on, at midnight UTC. */
export function utcDayOf(moment: string): Date {
	const day = new Date(moment);
	return new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate()));
}

export function utcDay(year: number, monthIndex: number, dayOfMonth: number): Date {
	return new Date(Date.UTC(year, monthIndex, dayOfMonth));
}

export function addDays(day: Date, days: number): Date {
	return new Date(day.getTime() + days * millisecondsInDay);
}

/** The same day of the month that many months on, held to the month's last day as .NET's AddMonths does. */
export function addMonths(day: Date, months: number): Date {
	const firstOfTarget = utcDay(day.getUTCFullYear(), day.getUTCMonth() + months, 1);
	const lastDay = daysInMonth(firstOfTarget.getUTCFullYear(), firstOfTarget.getUTCMonth());
	return utcDay(firstOfTarget.getUTCFullYear(), firstOfTarget.getUTCMonth(), Math.min(day.getUTCDate(), lastDay));
}

export function daysInMonth(year: number, monthIndex: number): number {
	return utcDay(year, monthIndex + 1, 0).getUTCDate();
}

export function daysBetween(from: Date, to: Date): number {
	return Math.round((to.getTime() - from.getTime()) / millisecondsInDay);
}

export function isWeekend(day: Date): boolean {
	const weekday = day.getUTCDay();
	return weekday === Weekdays.saturday || weekday === Weekdays.sunday;
}

/** The day as yyyy-mm-dd. */
export function isoDateOf(day: Date): string {
	return day.toISOString().slice(0, isoDateLength);
}
