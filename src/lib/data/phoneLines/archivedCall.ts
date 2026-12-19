/** The limits of phone_line_agent_calls and phone_line_call_gaps (0504), stated once for the fetch and the migration. */
export const archivedCallLimits = {
	longestAgentCallId: 64,
	longestCaller: 32,
	longestEndedReason: 200,
	longestSummary: 20000,
	longestTranscript: 200000,
	longestGapReason: 300
} as const;

/** How long a call is kept, and how far back the voice agent still holds its calls. */
export const callArchiveDays = { kept: 365, heldByTheAgent: 14 } as const;

/** One call the voice agent took on a line, as YBT keeps it for a year. */
export type ArchivedCall = {
	id: string;
	lineCode: string;
	lineName: string;
	caller: string | null;
	startedAt: string;
	endedAt: string | null;
	endedReason: string | null;
	summary: string;
};

/** A call with everything said on it, which only the people on the line's company read. */
export type ArchivedCallInFull = ArchivedCall & { details: Record<string, unknown>; transcript: string };

/** A stretch of time whose calls could not be fetched from the voice agent, so they are not in the log. */
export type CallGap = { from: string; to: string; reason: string };

const unknownEnding = 'not known';
const millisecondsInASecond = 1000;
const wordSeparator = /-/g;

/** How a call ended, in words: the agent's own reason with its hyphens read as spaces, such as "customer ended call". */
export function endingWords(endedReason: string | null): string {
	if (endedReason === null) return unknownEnding;
	return endedReason.replace(wordSeparator, ' ');
}

/** How long a call lasted in whole seconds, or null when it has no end. */
export function callSeconds(call: Pick<ArchivedCall, 'startedAt' | 'endedAt'>): number | null {
	if (call.endedAt === null) return null;
	const millisecondsLong = Date.parse(call.endedAt) - Date.parse(call.startedAt);
	return Math.round(millisecondsLong / millisecondsInASecond);
}
