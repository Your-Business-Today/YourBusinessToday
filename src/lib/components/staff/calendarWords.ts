import { formatBritishDate } from '$lib/data/britishDate';
import { isoDateDaysFrom } from '$lib/data/demo/demoDates';

const nextDay = 1;

export const nobodyOff = 'Nobody is off this month.';

type Stretch = { first: string; last: string };

function stretchesOf(offDays: string[]): Stretch[] {
	const stretches: Stretch[] = [];
	for (const day of offDays) {
		const latest = stretches.at(-1);
		const isNextDay = latest !== undefined && isoDateDaysFrom(latest.last, nextDay) === day;
		if (isNextDay) latest.last = day;
		if (!isNextDay) stretches.push({ first: day, last: day });
	}
	return stretches;
}

/** The days someone is off, run together where they follow on: 24 Dec 2026 to 29 Dec 2026, 31 Dec 2026. */
export function offDaysInWords(offDays: string[]): string {
	const stretches = stretchesOf(offDays).map(({ first, last }) => {
		if (first === last) return formatBritishDate(first);
		return `${formatBritishDate(first)} to ${formatBritishDate(last)}`;
	});
	return stretches.join(', ');
}

export const calendarIntroduction = 'Who is away each working day, from approved holiday and recorded absence. It never says why.';

/** The month's bank holidays in England and Wales, in one line. */
export function bankHolidaysInWords(days: { day: string; isBankHoliday: boolean }[]): string {
	const bankHolidays = days.filter((day) => day.isBankHoliday).map((day) => formatBritishDate(day.day));
	if (bankHolidays.length === 0) return 'No bank holidays this month.';
	return `Bank holidays: ${bankHolidays.join(', ')}.`;
}
