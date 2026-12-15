import { poundsOf } from '../valuations/valuationFigures';

const noAmountMark = '—';
const twoPlaces = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const weekDay = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const fullDay = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const shortMonth = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' });
const shortYear = new Intl.DateTimeFormat('en-GB', { year: '2-digit', timeZone: 'UTC' });

/** A cell's amount as the grid wrote it, in whole pounds: "£12,450"; a dash for nothing. */
export function cellAmountOf(amount: number): string {
	if (amount === 0) return noAmountMark;
	return poundsOf(amount);
}

/** A movement as the grid wrote it, money in marked with a plus: "+£1,200", "-£800"; a dash for nothing. */
export function signedAmountOf(amount: number): string {
	if (amount <= 0) return cellAmountOf(amount);
	return `+${poundsOf(amount)}`;
}

/** A balance to the penny: "£27,574.60". */
export function balanceOf(amount: number): string {
	return twoPlaces.format(amount);
}

/** The Monday a week starts, with its year: "19 Oct 2026". */
export function weekDayOf(isoDate: string): string {
	return fullDay.format(new Date(dayOf(isoDate)));
}

/** A column's heading: a week by its Monday, "19 Oct"; a later month by its month and year, "Jan 27". */
export function cellHeadingOf(isoDate: string, isMonth: boolean): string {
	const start = new Date(dayOf(isoDate));
	if (!isMonth) return weekDay.format(start);
	return `${shortMonth.format(start)} ${shortYear.format(start)}`;
}

/** The calendar day of a kept moment: "2026-10-19". */
export function dayOf(isoDate: string): string {
	return isoDate.slice(0, 10);
}
