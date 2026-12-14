import { sharedConstructionIndustryScheme } from '$lib/data/taxCalculator/constructionRules';
import { formatBritishDate } from '$lib/data/britishDate';

/** A tax month by the calendar month it ends in, written as 2027-01 for the one from 6 December 2026 to 5 January 2027. */
export type TaxMonth = string;

/** The first and last day of a tax month, written as 2026-12-06 and 2027-01-05. */
export type TaxMonthDays = { startsOn: string; endsOn: string };

const { taxMonthEndsOnDay } = sharedConstructionIndustryScheme;
const taxMonthPattern = /^\d{4}-(0[1-9]|1[0-2])$/;
const monthsInYear = 12;

const twoDigits = (value: number) => String(value).padStart(2, '0');

function calendarMonthAfter(year: number, month: number): { year: number; month: number } {
	if (month === monthsInYear) return { year: year + 1, month: 1 };
	return { year, month: month + 1 };
}

/** The tax month a day falls in: up to the 5th it ends that month, from the 6th it ends the next. */
export function taxMonthOf(isoDate: string): TaxMonth {
	const [year, month, day] = isoDate.split('-').map(Number);
	const ending = day <= taxMonthEndsOnDay ? { year, month } : calendarMonthAfter(year, month);
	return `${ending.year}-${twoDigits(ending.month)}`;
}

/** The days a tax month runs over, from the 6th of the month before to the 5th of its own. */
export function taxMonthDaysOf(taxMonth: TaxMonth): TaxMonthDays {
	const [year, month] = taxMonth.split('-').map(Number);
	const startMonth = month === 1 ? { year: year - 1, month: monthsInYear } : { year, month: month - 1 };
	const startsOn = `${startMonth.year}-${twoDigits(startMonth.month)}-${twoDigits(taxMonthEndsOnDay + 1)}`;
	return { startsOn, endsOn: `${taxMonth}-${twoDigits(taxMonthEndsOnDay)}` };
}

/** A tax month in words: 6 Dec 2026 to 5 Jan 2027. */
export function describeTaxMonth(taxMonth: TaxMonth): string {
	const { startsOn, endsOn } = taxMonthDaysOf(taxMonth);
	return `${formatBritishDate(startsOn)} to ${formatBritishDate(endsOn)}`;
}

/** Whether the tax month has ended by the day given. */
export function isTaxMonthOver(taxMonth: TaxMonth, today: string): boolean {
	const { endsOn } = taxMonthDaysOf(taxMonth);
	return endsOn < today;
}

/** Whether the day falls within the tax month. */
export function isInTaxMonth(isoDate: string, taxMonth: TaxMonth): boolean {
	return taxMonthOf(isoDate) === taxMonth;
}

/** Why the value is not a tax month, or null when it is one written as 2027-01. */
export function taxMonthRefusal(fieldName: string, candidate: unknown): string | null {
	const isWritten = typeof candidate === 'string' && taxMonthPattern.test(candidate);
	return isWritten ? null : `${fieldName} is a tax month, by the month it ends in, written as 2027-01 for 6 Dec 2026 to 5 Jan 2027.`;
}
