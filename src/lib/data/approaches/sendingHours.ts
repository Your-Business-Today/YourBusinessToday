import type { UkClock } from '../ukClock';

/** The UK hours an approach email goes in: one sending in each hour from nine to five, on working days. */
export const sendingHours = { first: 9, last: 17 } as const;

const saturday = 6;
const sunday = 0;

/** "Every hour from 9am to 5pm on working days", for the page and the connector. */
export const sendingHoursInWords = 'every hour from 9am to 5pm on working days';

function hourOf({ time }: UkClock): number {
	return Number(time.slice(0, 2));
}

/** The day of the week a UK date falls on, Sunday as 0. */
export function weekdayOf({ date }: UkClock): number {
	return new Date(`${date}T12:00:00Z`).getUTCDay();
}

/** Whether approach emails go on this day: Monday to Friday. */
export function isWorkingDay(clock: UkClock): boolean {
	const weekday = weekdayOf(clock);
	return weekday !== saturday && weekday !== sunday;
}

/** How many of today's sendings are still to come at this moment, this one counted; none outside the sending hours. */
export function sendingsLeftAt(clock: UkClock): number {
	const hour = hourOf(clock);
	const isInHours = hour >= sendingHours.first && hour <= sendingHours.last;
	if (!isWorkingDay(clock) || !isInHours) return 0;
	return sendingHours.last - hour + 1;
}

/**
 * How many emails this sending takes: what is due and still has room today, spread evenly over the sendings left,
 * so the day's emails go out through the day and the last sending takes whatever remains.
 */
export function shareForThisSending(dueCount: number, roomToday: number, sendingsLeft: number): number {
	if (sendingsLeft <= 0) return 0;
	return Math.ceil(Math.min(dueCount, roomToday) / sendingsLeft);
}
