const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const keptDay = /^(\d{4})-(\d{2})-(\d{2})/;
const shortMonthNames = monthNames.map((name) => name.slice(0, 3));
const dayLength = 10;
const millisecondsInADay = 86_400_000;

/** The kept day as a moment at midnight UTC, read from the text the export wrote; none when it holds no day. */
function dayOf(kept: string): Date | null {
	const match = keptDay.exec(kept);
	if (match === null) return null;
	const [, year, month, day] = match;
	return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
}

/** The day a kept value names, "2026-09-18"; '' where none was kept. */
export function keptDayOf(kept: string): string {
	const day = dayOf(kept);
	if (day === null) return '';
	return day.toISOString().slice(0, dayLength);
}

/** A kept day moved on by a number of days, "2026-09-18" + 2 → "2026-09-20". */
export function dayAfter(kept: string, days: number): string {
	const day = dayOf(kept);
	if (day === null) return '';
	return new Date(day.getTime() + days * millisecondsInADay).toISOString().slice(0, dayLength);
}

/** The day of the week a kept day falls on, Sunday first as 0; none when no day was kept. */
export function weekdayOf(kept: string): number | null {
	return dayOf(kept)?.getUTCDay() ?? null;
}

/** A kept day as the report list wrote it, "18 Sep 2026"; '—' where none was kept. */
export function listDayOf(kept: string): string {
	const day = dayOf(kept);
	if (day === null) return '—';
	return `${day.getUTCDate()} ${shortMonthNames[day.getUTCMonth()]} ${day.getUTCFullYear()}`;
}

/** A kept day as the report's sentences wrote it, "18 September 2026"; '' where none was kept. */
export function sentenceDayOf(kept: string): string {
	const day = dayOf(kept);
	if (day === null) return '';
	return `${day.getUTCDate()} ${monthNames[day.getUTCMonth()]} ${day.getUTCFullYear()}`;
}

/** A kept day as the report headed a day, "Friday 18 September 2026"; '' where none was kept. */
export function headingDayOf(kept: string): string {
	const day = dayOf(kept);
	if (day === null) return '';
	return `${dayNames[day.getUTCDay()]} ${sentenceDayOf(kept)}`;
}

/** The name of the day a kept day falls on, "Friday"; '' where none was kept. */
export function weekdayNameOf(kept: string): string {
	const day = dayOf(kept);
	if (day === null) return '';
	return dayNames[day.getUTCDay()];
}

/** Whether a kept moment falls on a day from the start of the week to its end, both days counted. */
export function isWithin(kept: string, periodStart: string, periodEnd: string): boolean {
	const day = keptDayOf(kept);
	if (day === '') return false;
	return day >= keptDayOf(periodStart) && day <= keptDayOf(periodEnd);
}
