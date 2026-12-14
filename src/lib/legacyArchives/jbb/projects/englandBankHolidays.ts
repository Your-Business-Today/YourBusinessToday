import { addDays, daysInMonth, isoDateOf, isWeekend, utcDay, Weekdays } from './utcDays';

/**
 * England and Wales's bank holidays, worked out for any year by the rules the old portal used: New Year's Day,
 * Good Friday, Easter Monday, the early May, spring and summer Mondays, Christmas Day and Boxing Day, each moved
 * to the next weekday when it falls at a weekend. A holiday declared once by proclamation is not known.
 */
const Months = { january: 0, may: 4, august: 7, december: 11 } as const;
const christmasDay = 25;
const boxingDay = 26;
const daysToTheChristmasSubstitute = 2;
const daysFromEasterToGoodFriday = -2;
const daysFromEasterToEasterMonday = 1;

export function isBankHoliday(day: Date): boolean {
	return bankHolidaysIn(day.getUTCFullYear()).includes(isoDateOf(day));
}

export function bankHolidaysIn(year: number): string[] {
	const easterSunday = easterSundayIn(year);
	const holidays = [
		newYearsDayObserved(year),
		addDays(easterSunday, daysFromEasterToGoodFriday),
		addDays(easterSunday, daysFromEasterToEasterMonday),
		firstMondayOf(year, Months.may),
		lastMondayOf(year, Months.may),
		lastMondayOf(year, Months.august),
		christmasObserved(utcDay(year, Months.december, christmasDay)),
		christmasObserved(utcDay(year, Months.december, boxingDay))
	];
	return holidays.map(isoDateOf);
}

function newYearsDayObserved(year: number): Date {
	const newYearsDay = utcDay(year, Months.january, 1);
	const weekday = newYearsDay.getUTCDay();
	if (weekday === Weekdays.saturday) return addDays(newYearsDay, 2);
	if (weekday === Weekdays.sunday) return addDays(newYearsDay, 1);
	return newYearsDay;
}

function christmasObserved(day: Date): Date {
	return isWeekend(day) ? addDays(day, daysToTheChristmasSubstitute) : day;
}

function firstMondayOf(year: number, monthIndex: number): Date {
	let day = utcDay(year, monthIndex, 1);
	while (day.getUTCDay() !== Weekdays.monday) day = addDays(day, 1);
	return day;
}

function lastMondayOf(year: number, monthIndex: number): Date {
	let day = utcDay(year, monthIndex, daysInMonth(year, monthIndex));
	while (day.getUTCDay() !== Weekdays.monday) day = addDays(day, -1);
	return day;
}

/** The Gregorian Easter Sunday, by the anonymous (Meeus/Jones/Butcher) computus, as the portal reckoned it. */
function easterSundayIn(year: number): Date {
	const golden = year % 19;
	const century = Math.floor(year / 100);
	const yearOfCentury = year % 100;
	const moonCorrection = Math.floor((century + 8) / 25);
	const orbitCorrection = Math.floor((century - moonCorrection + 1) / 3);
	const epact = (19 * golden + century - Math.floor(century / 4) - orbitCorrection + 15) % 30;
	const weekday = (32 + 2 * (century % 4) + 2 * Math.floor(yearOfCentury / 4) - epact - (yearOfCentury % 4)) % 7;
	const paschal = Math.floor((golden + 11 * epact + 22 * weekday) / 451);
	const monthAndDay = epact + weekday - 7 * paschal + 114;
	return utcDay(year, Math.floor(monthAndDay / 31) - 1, (monthAndDay % 31) + 1);
}
