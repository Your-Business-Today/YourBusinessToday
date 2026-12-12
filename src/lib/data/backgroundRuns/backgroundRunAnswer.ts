import { backgroundStartKinds, type BackgroundStart } from './backgroundStartKind';
import type { BackgroundRun } from './backgroundRun';

/** The work in a Claude's words, and where to read what it wrote without starting another run. */
export type BackgroundWork = { what: string; readItWith: string };

/** One answer for every connector call that starts long work in the background, so each says the same things in the same words. */
export function describeBackgroundStart(told: BackgroundStart, work: BackgroundWork): string {
	if (told.kind === backgroundStartKinds.refused) return `${work.what} could not start: ${told.reason}.`;
	if (told.kind === backgroundStartKinds.alreadyRunning) return [describeRunning(told.run, work), readItWith(work)].join(' ');
	return [`${work.what} started in the background; it runs for up to five minutes and nothing waits on it.`, describeRunBefore(told.run), readItWith(work)].filter(isSaid).join(' ');
}

function describeRunning(run: BackgroundRun | null, work: BackgroundWork): string {
	const soFar = run === null ? '' : `, started ${run.secondsRunning} seconds ago with ${run.rowsWritten} written so far`;
	return `${work.what} is already running in the background${soFar}, so nothing new was started.`;
}

function describeRunBefore(run: BackgroundRun | null): string {
	if (run === null || run.note === '') return '';
	const ending = run.hasStopped ? 'stopped part way' : 'finished';
	return `The run before it ${ending}: ${run.note}`;
}

function readItWith(work: BackgroundWork): string {
	return `In a few minutes ${work.readItWith} says what it wrote; calling this again then says how the run went and starts the next one.`;
}

function isSaid(sentence: string): boolean {
	return sentence !== '';
}
