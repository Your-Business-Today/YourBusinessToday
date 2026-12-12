/** The longest a run started in the background may take: the watch door's own limit, with a little time to close. */
export const longestBackgroundRunSeconds = 330;

const millisecondsPerSecond = 1000;

/** A run as the watch run log keeps it. */
export type LoggedRun = { startedAt: string; finishedAt: string | null; rowsWritten: number; resumeMarker: string; note: string };

/** How a run started in the background stands: still going, finished with its note, or stopped part way. */
export type BackgroundRun = {
	startedAt: string;
	isRunning: boolean;
	hasStopped: boolean;
	rowsWritten: number;
	stage: string;
	note: string;
	secondsRunning: number;
};

/** A run with no finish and no note is still going, until the door's limit has passed and it can only have been cut off. */
export function standingOf(run: LoggedRun, now: number): BackgroundRun {
	const secondsRunning = Math.floor((now - Date.parse(run.startedAt)) / millisecondsPerSecond);
	const isUnfinished = run.finishedAt === null;
	const isWithinLimit = secondsRunning < longestBackgroundRunSeconds;
	const isRunning = isUnfinished && run.note === '' && isWithinLimit;
	return {
		startedAt: run.startedAt,
		isRunning,
		hasStopped: isUnfinished && !isRunning,
		rowsWritten: run.rowsWritten,
		stage: run.resumeMarker,
		note: run.note,
		secondsRunning
	};
}
