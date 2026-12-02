import { meetingSlotRules } from './preOnboardingRules';
import { formatUkTime } from '$lib/data/britishDate';
import { londonTimeZone, momentOnUkClock, ukClockAt } from '$lib/data/ukClock';

const dayInMilliseconds = 24 * 60 * 60 * 1000;
const saturday = 6;
const sunday = 0;
const middayUtc = 'T12:00:00Z';
const dateLength = 10;

function isWorkingDay(day: string): boolean {
	const weekday = new Date(`${day}${middayUtc}`).getUTCDay();
	return weekday !== saturday && weekday !== sunday;
}

function dayAfter(day: string): string {
	const next = new Date(new Date(`${day}${middayUtc}`).getTime() + dayInMilliseconds);
	return next.toISOString().slice(0, dateLength);
}

/** The working days the page offers, as YYYY-MM-DD on a UK clock, starting a little ahead so there is time to prepare. */
export function offeredDays(now: Date): string[] {
	const days: string[] = [];
	let day = ukClockAt(now).date;
	let workingDaysPassed = 0;
	while (days.length < meetingSlotRules.workingDaysOffered) {
		day = dayAfter(day);
		if (!isWorkingDay(day)) continue;
		workingDaysPassed++;
		if (workingDaysPassed >= meetingSlotRules.firstWorkingDayAhead) days.push(day);
	}
	return days;
}

/** Every meeting time the page offers, as moments, leaving out the ones another prospect has booked. */
export function openMeetingSlots(now: Date, bookedMoments: string[]): string[] {
	const booked = new Set(bookedMoments.map((moment) => new Date(moment).toISOString()));
	const slots = offeredDays(now).flatMap((day) => meetingSlotRules.startTimes.map((time) => momentOnUkClock({ date: day, time })));
	const moments = slots.filter((slot): slot is Date => slot !== null).map((slot) => slot.toISOString());
	return moments.filter((moment) => !booked.has(moment));
}

const dayHeading = new Intl.DateTimeFormat('en-GB', { timeZone: londonTimeZone, weekday: 'long', day: 'numeric', month: 'long' });

/** One day's free times, under the heading the page shows, such as "Friday 4 December". */
export type MeetingDay = { heading: string; slots: string[] };

/** The free times grouped by the UK day they fall on, in order. */
export function meetingDaysOf(slots: string[]): MeetingDay[] {
	const days = new Map<string, string[]>();
	for (const slot of slots) {
		const heading = dayHeading.format(new Date(slot));
		days.set(heading, [...(days.get(heading) ?? []), slot]);
	}
	return [...days].map(([heading, daySlots]) => ({ heading, slots: daySlots }));
}

/** A meeting as the page and the lead's record say it: "Friday 4 December at 10:00". */
export function describeMeetingTime(moment: string): string {
	return `${dayHeading.format(new Date(moment))} at ${formatUkTime(moment)}`;
}
