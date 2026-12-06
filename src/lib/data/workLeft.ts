import { githubAgent, lifecycleSteps, type LifecycleStepName } from './lifecycleStep';

export type RecordedStep = { step: LifecycleStepName; agent: string; note: string };

export type WorkLeft = { note: string };

/**
 * What a task's lifecycle says is still left: the note of the latest step an AI recorded, when that step released
 * the work unfinished. GitHub's own steps, the pull request opening and merging, say nothing about what is left,
 * so a release recorded before the merge still stands after it.
 */
export function workLeftOn(steps: RecordedStep[]): WorkLeft | null {
	const latest = steps.findLast(isRecordedByAnAgent);
	if (latest === undefined || latest.step !== lifecycleSteps.released) return null;
	return { note: latest.note };
}

/** The parts still left after some of the work has merged: what the top of a task shows. */
export function partsLeftAfterMerge(steps: RecordedStep[]): WorkLeft | null {
	const hasMerged = steps.some((recorded) => recorded.step === lifecycleSteps.merged);
	if (!hasMerged) return null;
	return workLeftOn(steps);
}

export function isReleasingWork(step: LifecycleStepName): boolean {
	return step === lifecycleSteps.released;
}

export function workLeftSentence(workLeft: WorkLeft): string {
	if (workLeft.note === '') return 'Still left: the release named nothing, so read the last message on this task.';
	return `Still left: ${workLeft.note}`;
}

function isRecordedByAnAgent(step: RecordedStep): boolean {
	return step.agent !== githubAgent;
}
