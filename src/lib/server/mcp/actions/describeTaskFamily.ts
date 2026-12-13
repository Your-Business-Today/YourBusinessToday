import { taskStatusLabelFor } from '$lib/data/taskKind';
import { sharedFixLines } from './describeSharedFix';
import type { FamilyTask } from '$lib/data/taskDeletion';
import type { SharedFixSibling } from '$lib/data/sharedFaults/sharedFault';

type TaskFamilyShown = { parentTask: FamilyTask | null; subtasks: FamilyTask[]; sharedFixSiblings?: SharedFixSibling[] };

/**
 * Where a task sits in its tree: the task it is a subtask of, the subtasks under it with where each stands, and
 * for a shared fault the same FIX on the type's other products.
 */
export function taskFamilyLines({ parentTask, subtasks, sharedFixSiblings = [] }: TaskFamilyShown): string[] {
	return [...parentLines(parentTask), ...subtaskLines(subtasks), ...sharedFixLines(sharedFixSiblings)];
}

/** One task in a list of a task's subtasks: its title, where it stands and its id. */
export function subtaskLine(subtask: FamilyTask): string {
	const status = taskStatusLabelFor(subtask.kind, subtask.status);
	return `- "${subtask.title}" (${status}, task id: ${subtask.id})`;
}

function parentLines(parentTask: FamilyTask | null): string[] {
	if (parentTask === null) return [];
	return [`Subtask of: "${parentTask.title}" (task id: ${parentTask.id})`];
}

function subtaskLines(subtasks: FamilyTask[]): string[] {
	if (subtasks.length === 0) return ['Subtasks: none.'];
	return ['Subtasks:', ...subtasks.map(subtaskLine)];
}
