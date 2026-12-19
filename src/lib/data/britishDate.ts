import { londonTimeZone } from './ukClock';

const britishLocale = 'en-GB';

export function formatBritishDate(isoDate: string): string {
	return new Date(isoDate).toLocaleDateString(britishLocale, {
		day: 'numeric',
		month: 'short',
		year: 'numeric'
	});
}

export function formatBritishDateTime(isoDate: string): string {
	return new Date(isoDate).toLocaleString(britishLocale, {
		day: 'numeric',
		month: 'short',
		hour: '2-digit',
		minute: '2-digit'
	});
}

export function formatBritishTime(isoDate: string): string {
	return new Date(isoDate).toLocaleTimeString(britishLocale, { hour: '2-digit', minute: '2-digit' });
}

/** A moment as the UK clock read it, whatever clock the server or browser keeps: "31 Oct, 00:00". */
export function formatUkDateTime(isoDate: string): string {
	return new Date(isoDate).toLocaleString(britishLocale, {
		timeZone: londonTimeZone,
		day: 'numeric',
		month: 'short',
		hour: '2-digit',
		minute: '2-digit'
	});
}

/** A moment as the UK clock read it, with its year: "13 Nov 2026, 20:45". */
export function formatUkDayAndTime(isoDate: string): string {
	return new Date(isoDate).toLocaleString(britishLocale, {
		timeZone: londonTimeZone,
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit'
	});
}

/** The time of day as the UK clock read it, whatever clock the server or browser keeps: "14:02". */
export function formatUkTime(isoDate: string): string {
	return new Date(isoDate).toLocaleTimeString(britishLocale, { timeZone: londonTimeZone, hour: '2-digit', minute: '2-digit' });
}

const ukWeekdayDayAndTime = new Intl.DateTimeFormat(britishLocale, {
	timeZone: londonTimeZone,
	weekday: 'short',
	day: '2-digit',
	month: '2-digit',
	hour: '2-digit',
	minute: '2-digit',
	hourCycle: 'h23'
});

/** A moment in the week as the UK clock read it, with its weekday: "Tue 01/12 14:04". */
export function formatUkWeekdayAndTime(isoDate: string): string {
	const parts = new Map(ukWeekdayDayAndTime.formatToParts(new Date(isoDate)).map((part) => [part.type, part.value]));
	return `${parts.get('weekday')} ${parts.get('day')}/${parts.get('month')} ${parts.get('hour')}:${parts.get('minute')}`;
}
