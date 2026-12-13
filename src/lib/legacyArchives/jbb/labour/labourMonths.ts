const keptMonth = /^(\d{4})-(\d{2})/;
const monthsInYear = 12;
const monthNames = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The month a kept day falls in, as "2026-11"; none when the text holds no month. */
export function monthOf(kept: string): string | null {
	const match = keptMonth.exec(kept);
	if (match === null) return null;
	return `${match[1]}-${match[2]}`;
}

/** The month a number of months away from the given one, before or after. */
export function monthFrom(month: string, months: number): string {
	const [year, monthNumber] = month.split('-').map(Number);
	const counted = year * monthsInYear + (monthNumber - 1) + months;
	const nextYear = Math.floor(counted / monthsInYear);
	const nextMonth = (counted % monthsInYear) + 1;
	return `${nextYear}-${String(nextMonth).padStart(2, '0')}`;
}

/** The month's heading as the overview wrote it, "November 2026". */
export function monthHeadingOf(month: string): string {
	return monthNames.format(new Date(`${month}-01T00:00:00Z`));
}

/** The first day of the month, "2026-11-01". */
export function monthStartOf(month: string): string {
	return `${month}-01`;
}

/** Whether a kept day falls in the month. */
export function isInMonth(kept: string, month: string): boolean {
	return monthOf(kept) === month;
}

/** The month to open on: the one asked for, else the month of the newest day kept, else the export's month. */
export function monthToOpen(asked: string | null, keptDays: string[], exportBuiltAt: string): string | null {
	const askedMonth = asked === null ? null : monthOf(asked);
	if (askedMonth !== null) return askedMonth;
	const newest = [...keptDays].sort().at(-1);
	return monthOf(newest ?? exportBuiltAt);
}
