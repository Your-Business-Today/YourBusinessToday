import { ukClockAt } from '$lib/data/ukClock';
import { isClosedOn } from './closureRules';
import { isWorkingDay } from './officeHours';
import type { CallHours, PhoneLineClosure } from './phoneLine';

/** Whether someone takes calls from the receptionist at a moment, UK time; never on a day the line is closed, nor without hours held. */
export function takesCallsAt(hours: CallHours | null, closures: PhoneLineClosure[], moment: Date): boolean {
	const { date, time } = ukClockAt(moment);
	if (hours === null || isClosedOn(closures, date)) return false;
	const isOneOfTheirDays = hours.isEveryDay || isWorkingDay(date);
	return isOneOfTheirDays && time >= hours.from && time < hours.until;
}

/** The hours someone takes calls in: "Monday to Friday 09:00 to 17:00". */
export function callHoursWords(hours: CallHours): string {
	const days = hours.isEveryDay ? 'every day' : 'Monday to Friday';
	return `${days} ${hours.from} to ${hours.until}`;
}
