import { addDays, daysBetween, utcDayOf } from '../projects/utcDays';
import { defaultResponseWindowDays } from './requestWords';

/** A request's dates as the export kept them, an empty string where none was set. */
export type RequestDates = {
	raisedAt: string;
	issuedAt: string;
	responseDue: string;
	respondedAt: string;
	closedAt: string;
	isClosed: boolean;
};

/** The day the request went out: its issue date, else the day it was raised. */
export function issuedOnOf(dates: RequestDates): string {
	return dates.issuedAt === '' ? dates.raisedAt : dates.issuedAt;
}

/** The days a request stood unanswered, as the portal counted them on the day it was read; null for a closed one with no close date. */
export function daysOutstandingOf(dates: RequestDates, asAt: string): number | null {
	const issuedOn = utcDayOf(issuedOnOf(dates));
	const endedAt = dates.closedAt === '' ? dates.respondedAt : dates.closedAt;
	if (dates.isClosed && endedAt === '') return null;
	const endedOn = dates.isClosed ? utcDayOf(endedAt) : utcDayOf(asAt);
	return Math.max(0, daysBetween(issuedOn, endedOn));
}

/** Whether an open, unanswered request had passed its response date, or a week from issue when it had none. */
export function isOverdueOf(dates: RequestDates, asAt: string): boolean {
	if (dates.isClosed || dates.respondedAt !== '') return false;
	return daysBetween(dueOnOf(dates), utcDayOf(asAt)) > 0;
}

function dueOnOf(dates: RequestDates): Date {
	if (dates.responseDue !== '') return utcDayOf(dates.responseDue);
	return addDays(utcDayOf(issuedOnOf(dates)), defaultResponseWindowDays);
}
