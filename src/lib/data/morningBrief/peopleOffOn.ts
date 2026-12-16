import type { TeamCalendar } from '$lib/data/staff/absence/teamCalendar';
import type { BriefPersonOff } from './morningBrief';

/** The people the calendar has off on the day, never saying why. */
export function peopleOffOn(calendar: TeamCalendar, day: string): BriefPersonOff[] {
	return calendar.rows.filter((row) => row.offDays.includes(day)).map(({ staffMemberId, fullName }) => ({ staffMemberId, fullName }));
}
