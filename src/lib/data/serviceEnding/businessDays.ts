import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import { englandBankHolidays, lastYearWithKnownBankHolidays } from './englandBankHolidays';

const saturday = 6;
const sunday = 0;
const nextDay = 1;

/** Whether the day is a Business Day: not a Saturday, a Sunday or a bank holiday in England. */
export function isBusinessDay(isoDate: string): boolean {
	const weekday = new Date(`${isoDate}T00:00:00Z`).getUTCDay();
	const isWeekend = weekday === saturday || weekday === sunday;
	if (isWeekend) return false;
	return !englandBankHolidays.includes(isoDate);
}

/** The day that many Business Days after the one given, or null when it falls past the years whose bank holidays are known. */
export function businessDaysAfter(isoDate: string, count: number): string | null {
	let day = isoDate;
	let counted = 0;
	while (counted < count) {
		day = isoDateDaysFrom(day, nextDay);
		if (isBusinessDay(day)) counted += 1;
	}
	const year = Number(day.slice(0, 4));
	if (year > lastYearWithKnownBankHolidays) return null;
	return day;
}
