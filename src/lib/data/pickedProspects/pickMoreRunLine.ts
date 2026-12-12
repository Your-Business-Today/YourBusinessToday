import { pickMoreStages } from './pickMoreTiming';
import type { BackgroundRun } from '../backgroundRuns/backgroundRun';
import type { BackgroundStartKind } from '../backgroundRuns/backgroundStartKind';
import { backgroundStartKinds } from '../backgroundRuns/backgroundStartKind';

/** How long ago a finished pick is still worth showing beside the button. */
const lastPickShownForSeconds = 3600;
const secondsInAMinute = 60;

/** What the Pipeline says after Pick more now is pressed: that it started, or that one is already going. */
export function describePickMoreStart(kind: BackgroundStartKind): string {
	if (kind === backgroundStartKinds.alreadyRunning) return 'Picking more is already running: its progress is shown beside the button, and nothing new was started.';
	return 'Picking more in the background: carry on working, and its progress shows beside the button.';
}

/** The line beside the button: how far a run has got, how the last one ended, or nothing when there is none worth showing. */
export function describePickMoreRun(run: BackgroundRun | null): string | null {
	if (run === null) return null;
	if (run.isRunning) return `Picking more, ${describeElapsed(run.secondsRunning)} in: ${describeStage(run)}`;
	if (run.secondsRunning > lastPickShownForSeconds) return null;
	if (run.hasStopped) return `The last pick stopped part way${run.note === '' ? '' : `: ${run.note}`}. Press Pick more now to carry on.`;
	return `Last pick: ${run.note}`;
}

function describeStage(run: BackgroundRun): string {
	if (run.stage === pickMoreStages.picking) return `read ${run.rowsWritten} companies' accounts, now picking from them…`;
	return 'reading accounts from Companies House…';
}

function describeElapsed(seconds: number): string {
	const minutes = Math.floor(seconds / secondsInAMinute);
	const leftOver = String(seconds % secondsInAMinute).padStart(2, '0');
	return `${minutes}:${leftOver}`;
}
