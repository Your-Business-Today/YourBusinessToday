import { ukClockAt } from '$lib/data/ukClock';

/** The brief goes from seven each morning, UK time, so it is waiting when the reader starts the day. */
export const briefSendsFrom = '07:00';

/** Why no brief is sent at the moment, or null when the morning's briefs are due. */
export function whyNoBriefAt(moment: Date): string | null {
	const clock = ukClockAt(moment);
	if (clock.time < briefSendsFrom) return `It is before ${briefSendsFrom} on a UK clock, so no brief is sent yet.`;
	return null;
}
