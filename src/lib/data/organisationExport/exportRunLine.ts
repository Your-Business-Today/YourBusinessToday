import { backgroundStartKinds, type BackgroundStartKind } from '../backgroundRuns/backgroundStartKind';
import type { BackgroundRun } from '../backgroundRuns/backgroundRun';

/** How long ago a finished export is still worth a line beside the button. */
const lastExportShownForSeconds = 3600;

/** What the Data tab says after Export everything is pressed. */
export function describeExportStart(kind: BackgroundStartKind): string {
	if (kind === backgroundStartKinds.alreadyRunning) return 'Your export is already running: its progress shows on the Data tab, and nothing new was started.';
	return 'Exporting in the background: carry on working, and download it from the Data tab when it is ready.';
}

/** The line on the Data tab: how far the export has got, how it ended, or nothing when there is none worth showing. */
export function describeExportRun(run: BackgroundRun | null): string | null {
	if (run === null) return null;
	if (run.isRunning) return `Exporting, ${run.secondsRunning} seconds in: the zips are being packed.`;
	if (run.secondsRunning > lastExportShownForSeconds) return null;
	if (run.hasStopped) return `The last export stopped part way${run.note === '' ? '' : `: ${run.note}`}. Press Export everything to try again.`;
	return run.note;
}
