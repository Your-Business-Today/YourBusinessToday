import { dayAfter, sameDayMonthsOn } from './calendarMonths';

const monthsToPay = 9;
const monthsToFile = 12;

/** The two Corporation Tax deadlines of one accounting period, worked from the day it ends. */
export type CorporationTaxDates = { periodEndsOn: string; paymentDueOn: string; returnDueOn: string };

/**
 * Payment 9 months and 1 day after the period ends, counted as 9 months on from the day after it,
 * so a period ending on the last of a month is paid on the first: 30 June pays by 1 April.
 */
export function corporationTaxDatesFor(periodEndsOn: string): CorporationTaxDates {
	const paymentDueOn = sameDayMonthsOn(dayAfter(periodEndsOn), monthsToPay);
	const returnDueOn = sameDayMonthsOn(periodEndsOn, monthsToFile);
	return { periodEndsOn, paymentDueOn, returnDueOn };
}
