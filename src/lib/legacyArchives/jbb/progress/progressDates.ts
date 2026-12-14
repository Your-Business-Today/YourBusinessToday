const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const keptDay = /^(\d{4})-(\d{2})-(\d{2})/;
const keptClock = /T(\d{2}:\d{2})/;

/** A kept day's parts, read from the text the export wrote, so no clock moves it; none when the text holds no day. */
function dayPartsOf(kept: string) {
	const match = keptDay.exec(kept);
	if (match === null) return null;
	const [, year, month, day] = match;
	const weekday = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))).getUTCDay();
	return { year, month: monthNames[Number(month) - 1], day, weekday: dayNames[weekday] };
}

/** A kept day as the progress card wrote it, "05 Oct 2026"; '' where none was kept. */
export function cardDayOf(kept: string): string {
	const parts = dayPartsOf(kept);
	if (parts === null) return '';
	return `${parts.day} ${parts.month} ${parts.year}`;
}

/** A kept day as the site photo pool named the day a photograph shows, "Mon 5 Oct 2026". */
export function workDayOf(kept: string): string {
	const parts = dayPartsOf(kept);
	if (parts === null) return '';
	return `${parts.weekday} ${Number(parts.day)} ${parts.month} ${parts.year}`;
}

/** A kept moment as the weather line wrote when it was observed, "Mon 05 Oct, 08:00". */
export function observedMomentOf(kept: string): string {
	const parts = dayPartsOf(kept);
	const clock = keptClock.exec(kept)?.[1];
	if (parts === null || clock === undefined) return '';
	return `${parts.weekday} ${parts.day} ${parts.month}, ${clock}`;
}

/** A kept day as the Labour tab wrote a timesheet's day and the site register's date, "Mon 05 Oct". */
export function shortDayOf(kept: string): string {
	const parts = dayPartsOf(kept);
	if (parts === null) return '';
	return `${parts.weekday} ${parts.day} ${parts.month}`;
}
