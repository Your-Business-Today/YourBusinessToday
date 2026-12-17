import { momentOnUkClock } from '../ukClock';
import { sendingHours } from './sendingHours';

/** The day and time a person asked for a lined up email to wait until, as UK date and time; both empty when it goes at the next sending. */
export type SendOnAsked = { date: string; time: string };

export const noDayAsked: SendOnAsked = { date: '', time: '' };

/** The names the Pipeline's form gives the day and the time. */
export const sendOnFields = { date: 'sendOnDate', time: 'sendOnTime' } as const;

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const timePattern = /^\d{2}:\d{2}$/;
const hoursInADay = 24;
const minutesInAnHour = 60;
const firstSendingTime = `${String(sendingHours.first).padStart(2, '0')}:00`;

const refusals = {
	timeWithoutDate: 'A time to send was given without a day, so nothing was lined up. Give the day as YYYY-MM-DD.',
	notADate: 'The day to send must be a date as YYYY-MM-DD, so nothing was lined up.',
	notATime: 'The time to send must be a UK time as HH:MM, so nothing was lined up.',
	skippedByTheClocks: 'That time does not happen on that day, because the clocks go forward, so nothing was lined up.',
	notAhead: 'The day and time to send have already passed, so nothing was lined up. Leave them empty to send at the next sending.'
} as const;

function isCalendarDay(day: string): boolean {
	if (!datePattern.test(day)) return false;
	const noon = new Date(`${day}T12:00:00Z`);
	return !Number.isNaN(noon.getTime()) && noon.toISOString().startsWith(day);
}

function isTimeOfDay(time: string): boolean {
	if (!timePattern.test(time)) return false;
	const [hour, minute] = time.split(':').map(Number);
	return hour < hoursInADay && minute < minutesInAnHour;
}

/** The moment a lined up email may go, read from the UK day and time asked (the first sending hour when no time is given); null when no day is asked; or why it is refused. */
export function validateSendOn({ date, time }: SendOnAsked, now: Date): { sendOn: string | null } | string {
	const [day, hour] = [date.trim(), time.trim()];
	if (day === '' && hour !== '') return refusals.timeWithoutDate;
	if (day === '') return { sendOn: null };
	if (!isCalendarDay(day)) return refusals.notADate;
	const timeAsked = hour === '' ? firstSendingTime : hour;
	if (!isTimeOfDay(timeAsked)) return refusals.notATime;
	const moment = momentOnUkClock({ date: day, time: timeAsked });
	if (moment === null) return refusals.skippedByTheClocks;
	if (moment.getTime() <= now.getTime()) return refusals.notAhead;
	return { sendOn: moment.toISOString() };
}
