import { callArchiveDays, type CallGap } from './archivedCall';

const millisecondsInADay = 24 * 60 * 60 * 1000;
const safetyMinutes = 10;
const millisecondsInAMinute = 60 * 1000;

/** Where a fetch starts, and the stretch it can no longer reach because the agent has let it go, if any. */
export type CallFetchWindow = { from: Date; gap: CallGap | null };

export const lostToTheAgentReason = `The voice agent keeps only ${callArchiveDays.heldByTheAgent} days of calls, and none was fetched in time`;

function daysBefore(moment: Date, days: number): Date {
	return new Date(moment.getTime() - days * millisecondsInADay);
}

/** The earliest moment the agent still answers for, a few minutes inside its window so it never refuses the ask. */
export function earliestHeldByTheAgent(now: Date): Date {
	const windowStart = daysBefore(now, callArchiveDays.heldByTheAgent);
	return new Date(windowStart.getTime() + safetyMinutes * millisecondsInAMinute);
}

/**
 * Every fetch reads all the agent still holds, so a call still running last time is kept whole this time. The calls
 * between the last fetch and the start of what the agent holds are lost for good, and named as a gap. The very
 * first fetch has nothing before it to lose.
 */
export function callFetchWindow(now: Date, lastFetchedAt: string | null): CallFetchWindow {
	const from = earliestHeldByTheAgent(now);
	if (lastFetchedAt === null) return { from, gap: null };
	const lastFetched = new Date(lastFetchedAt);
	if (lastFetched >= from) return { from, gap: null };
	const gap = { from: lastFetched.toISOString(), to: from.toISOString(), reason: lostToTheAgentReason };
	return { from, gap };
}

/** Calls that started before this, and gaps that ended before it, are deleted: a call is kept a year. */
export function callKeptSince(now: Date): Date {
	return daysBefore(now, callArchiveDays.kept);
}

