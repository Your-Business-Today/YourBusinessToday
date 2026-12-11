const isoDateLength = 10;

function dateOf(isoDate: string): Date {
	return new Date(`${isoDate}T00:00:00Z`);
}

function lastDayOfMonth(year: number, monthIndex: number): number {
	return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

/** The same day of the month some months on, or the month's last day where that month is shorter. */
export function sameDayMonthsOn(isoDate: string, monthCount: number): string {
	const date = dateOf(isoDate);
	const targetMonth = date.getUTCMonth() + monthCount;
	const day = Math.min(date.getUTCDate(), lastDayOfMonth(date.getUTCFullYear(), targetMonth));
	return new Date(Date.UTC(date.getUTCFullYear(), targetMonth, day)).toISOString().slice(0, isoDateLength);
}

export function dayAfter(isoDate: string): string {
	const date = dateOf(isoDate);
	date.setUTCDate(date.getUTCDate() + 1);
	return date.toISOString().slice(0, isoDateLength);
}
