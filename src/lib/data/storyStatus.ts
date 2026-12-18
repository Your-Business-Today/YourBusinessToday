import { doneTaskStatus, inProgressTaskStatus, isTaskDone, taskStatuses, type TaskStatus } from './taskStatus';

export type StoryAndParts = { storyStatus: TaskStatus; partStatuses: TaskStatus[]; hasWorkLeft: boolean };

/**
 * Where a story stands once one of its parts has moved, or null when it stays as it is. A story starts when a part
 * starts, is done when its last part is done and its own lifecycle names nothing left, and opens again when a part
 * is reopened. A story on hold stays where someone put it, and a started story is never put back in the backlog.
 */
export function storyStatusFromParts(story: StoryAndParts): TaskStatus | null {
	const { partStatuses } = story;
	const hasParts = partStatuses.length > 0;
	if (!hasParts || story.storyStatus === taskStatuses.onHold) return null;
	if (isTaskDone(story.storyStatus)) return statusOfReopenedStory(story);
	if (areAllPartsDone(story) && !story.hasWorkLeft) return doneTaskStatus;
	if (story.storyStatus === taskStatuses.backlog && hasAnyPartStarted(story)) return inProgressTaskStatus;
	return null;
}

function statusOfReopenedStory(story: StoryAndParts): TaskStatus | null {
	if (areAllPartsDone(story)) return null;
	return inProgressTaskStatus;
}

function areAllPartsDone(story: StoryAndParts): boolean {
	return story.partStatuses.every(isTaskDone);
}

function hasAnyPartStarted(story: StoryAndParts): boolean {
	return story.partStatuses.some((status) => status === inProgressTaskStatus || isTaskDone(status));
}
