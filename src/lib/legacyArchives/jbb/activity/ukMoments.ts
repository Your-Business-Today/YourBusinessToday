const ukZone = 'Europe/London';
const dayAndMonth = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', timeZone: ukZone });
const fullMoment = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: ukZone });

/** A kept moment as milliseconds, for ordering; none when the text holds no moment. */
export function instantOf(kept: string): number | null {
	if (kept === '') return null;
	const instant = Date.parse(kept);
	if (Number.isNaN(instant)) return null;
	return instant;
}

/** A kept moment's day on the UK clock as the activity feed wrote it, "04/11"; '' where none was kept. */
export function feedDayOf(kept: string): string {
	const instant = instantOf(kept);
	if (instant === null) return '';
	return dayAndMonth.format(instant);
}

/** A kept moment on the UK clock as the activity feed's hover wrote it, "4 Nov 2026, 14:02"; '' where none was kept. */
export function feedMomentOf(kept: string): string {
	const instant = instantOf(kept);
	if (instant === null) return '';
	return fullMoment.format(instant);
}
