import { parseTaskStatus, taskStatusLabels } from '$lib/data/taskStatus';
import type { SharedFixSibling } from '$lib/data/sharedFaults/sharedFault';

/** The same FIX on the type's other products, each with where it stands, or nothing for a fault of one product. */
export function sharedFixLines(siblings: SharedFixSibling[]): string[] {
	if (siblings.length === 0) return [];
	return ['Shared fault: the same FIX on the other products of its type:', ...siblings.map(siblingLine)];
}

function siblingLine(sibling: SharedFixSibling): string {
	const status = taskStatusLabels[parseTaskStatus(sibling.status)];
	return `- ${sibling.projectName}: ${status} (task id: ${sibling.taskId})`;
}
