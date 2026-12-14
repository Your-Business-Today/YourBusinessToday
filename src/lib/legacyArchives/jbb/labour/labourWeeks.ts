const keptDay = /^(\d{4})-(\d{2})-(\d{2})/;
const dayInMilliseconds = 86_400_000;
const daysInWeek = 7;
const sundayIndex = 0;
const workingDays = 5;

/** The Monday of the week a kept day falls in, as "2026-11-16"; none when the text holds no day. */
export function mondayOf(kept: string): string | null {
	const match = keptDay.exec(kept);
	if (match === null) return null;
	const [, year, month, day] = match;
	const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
	const weekday = date.getUTCDay();
	const daysBack = weekday === sundayIndex ? daysInWeek - 1 : weekday - 1;
	return isoDayOf(date.getTime() - daysBack * dayInMilliseconds);
}

/** The Monday a week away from the given Monday, before or after. */
export function weekFrom(monday: string, weeks: number): string {
	return isoDayOf(Date.parse(`${monday}T00:00:00Z`) + weeks * daysInWeek * dayInMilliseconds);
}

/** The week's heading as the Labour tab wrote it, "w/c 16/11/2026". */
export function weekHeadingOf(monday: string): string {
	const [year, month, day] = monday.split('-');
	return `w/c ${day}/${month}/${year}`;
}

/** Whether a kept day falls in the week that starts on the given Monday. */
export function isInWeek(kept: string, monday: string): boolean {
	return mondayOf(kept) === monday;
}

/** The week to open on: the one asked for, else the week of the newest day kept, else none. */
export function weekToOpen(asked: string | null, keptDays: string[]): string | null {
	const askedMonday = asked === null ? null : mondayOf(asked);
	if (askedMonday !== null) return askedMonday;
	const newest = [...keptDays].sort().at(-1);
	if (newest === undefined) return null;
	return mondayOf(newest);
}

/** The week's working days, Monday to Friday. */
export function weekdaysOf(monday: string): string[] {
	const start = Date.parse(`${monday}T00:00:00Z`);
	return Array.from({ length: workingDays }, (_, index) => isoDayOf(start + index * dayInMilliseconds));
}

function isoDayOf(milliseconds: number): string {
	return new Date(milliseconds).toISOString().slice(0, 10);
}
