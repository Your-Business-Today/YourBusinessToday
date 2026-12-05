import { isWorkingDay, sendingHours, weekdayOf } from './sendingHours';
import type { UkClock } from '../ukClock';

/** The minute past each sending hour the sending run knocks at; vercel.json's approach_sending crons say the same. */
export const sendingMinute = 25;

const daysInAWeek = 7;
const daysToTheNextWorkingDay: Record<number, number> = { 5: 3, 6: 2 };
const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const noon = 12;

function sayHour(hour: number): string {
	const minute = String(sendingMinute).padStart(2, '0');
	const onTwelveHourClock = hour > noon ? hour - noon : hour;
	return `${onTwelveHourClock}:${minute}${hour >= noon ? 'pm' : 'am'}`;
}

/** The hour of today's next sending at this moment, or null when today has none left. */
function nextHourToday(clock: UkClock): number | null {
	if (!isWorkingDay(clock)) return null;
	const [hour, minute] = clock.time.split(':').map(Number);
	const hourToCome = minute < sendingMinute ? hour : hour + 1;
	const nextHour = Math.max(sendingHours.first, hourToCome);
	return nextHour <= sendingHours.last ? nextHour : null;
}

/** When the next hourly sending is, in words: "today at about 2:25pm", "tomorrow at about 9:25am", "on Monday at about 9:25am". */
export function describeNextSending(clock: UkClock): string {
	const hourToday = nextHourToday(clock);
	if (hourToday !== null) return `today at about ${sayHour(hourToday)}`;
	const weekday = weekdayOf(clock);
	const daysAway = daysToTheNextWorkingDay[weekday] ?? 1;
	const firstSending = `at about ${sayHour(sendingHours.first)}`;
	if (daysAway === 1) return `tomorrow ${firstSending}`;
	return `on ${weekdayNames[(weekday + daysAway) % daysInAWeek]} ${firstSending}`;
}
