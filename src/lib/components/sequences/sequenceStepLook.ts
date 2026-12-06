import { isTaskDone, taskStatuses, type TaskStatus } from '$lib/data/taskStatus';

export type StepLook = { nodeClasses: string; caption: string; isTicked: boolean; mark: string };

type LookedAtStep = { status: TaskStatus; isThisTask: boolean; isWaitedFor: boolean; stepNumber: number };

const doneClasses = 'border-positive bg-positive-ground text-positive';
const thisTaskClasses = 'border-ink bg-surface text-ink ring-4 ring-line';
const waitedForClasses = 'border-negative bg-negative-ground text-negative ring-4 ring-negative animate-pulse';
const inProgressClasses = 'border-caution bg-caution-ground text-caution';
const laterClasses = 'border-dashed border-line text-ink-faint';

const captions: Record<TaskStatus, string> = {
	backlog: 'next',
	in_progress: 'in progress',
	on_hold: 'on hold',
	done: 'done'
};

/** How one step of a sequence is drawn: ticked when done, ringed when it is this task, pulsing when it holds this task up. */
export function stepLook(step: LookedAtStep): StepLook {
	const isTicked = isTaskDone(step.status);
	const mark = `${step.stepNumber}`;
	const caption = step.isThisTask ? 'this task' : captions[step.status];
	return { nodeClasses: nodeClassesFor(step), caption, isTicked, mark };
}

function nodeClassesFor(step: LookedAtStep): string {
	if (isTaskDone(step.status)) return doneClasses;
	if (step.isWaitedFor) return waitedForClasses;
	if (step.isThisTask) return thisTaskClasses;
	if (step.status === taskStatuses.inProgress) return inProgressClasses;
	return laterClasses;
}
