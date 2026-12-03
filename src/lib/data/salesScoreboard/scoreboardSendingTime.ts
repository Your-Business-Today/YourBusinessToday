import { weekStartOf } from '$lib/data/calendarDays';
import { ukClockAt } from '$lib/data/ukClock';

/** The scoreboard goes from seven on a Monday morning, UK time, so it is waiting when the directors start the week. */
export const scoreboardSendsFrom = '07:00';

/** Why the scoreboard is not sent at the moment, or null when it is due. */
export function whyNotSendingAt(moment: Date): string | null {
	const clock = ukClockAt(moment);
	const isMonday = weekStartOf(clock.date) === clock.date;
	if (!isMonday) return 'It is not Monday on a UK clock, so no scoreboard is sent.';
	if (clock.time < scoreboardSendsFrom) return `It is before ${scoreboardSendsFrom} on a UK clock, so the scoreboard is not sent yet.`;
	return null;
}
