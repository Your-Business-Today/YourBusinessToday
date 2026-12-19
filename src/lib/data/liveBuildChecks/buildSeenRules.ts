export const buildSeenOutcomes = { passed: 'Passed', failed: 'Failed', couldNotCheck: 'Could not check' } as const;

export type BuildSeenOutcome = (typeof buildSeenOutcomes)[keyof typeof buildSeenOutcomes];

export const buildSeenLimits = { mostLines: 30, longestLine: 500, longestSeen: 1000 } as const;

export const buildSeenFields = { lines: 'lines', line: 'line', outcome: 'outcome', seen: 'seen' } as const;

/** How long a build that went live stays on the list of builds still to be seen working. */
export const daysABuildWaitsToBeSeen = 14;

/** One 'Done looks like' line of a build, with how it stood on the live site and what was on screen. */
export type SeenLine = { line: string; outcome: BuildSeenOutcome; seen: string };

export function hasFailedLine(lines: SeenLine[]): boolean {
	return lines.some((seenLine) => seenLine.outcome === buildSeenOutcomes.failed);
}
