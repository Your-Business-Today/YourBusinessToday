import { isBankHoliday } from '$lib/legacyArchives/jbb/projects/englandBankHolidays';
import { ukClockAt } from '$lib/data/ukClock';
import type { PhoneLineRinging } from './phoneLine';

const Weekdays = { sunday: 0, saturday: 6 } as const;

function isWeekend(day: Date): boolean {
	const weekday = day.getUTCDay();
	return weekday === Weekdays.saturday || weekday === Weekdays.sunday;
}

/** Whether the office is open at a moment: Monday to Friday, between its hours on a UK clock, and not a bank holiday. */
export function isOfficeOpen(ringing: PhoneLineRinging, moment: Date): boolean {
	const clock = ukClockAt(moment);
	const day = new Date(`${clock.date}T00:00:00Z`);
	if (isWeekend(day) || isBankHoliday(day)) return false;
	return clock.time >= ringing.opensAt && clock.time < ringing.closesAt;
}
