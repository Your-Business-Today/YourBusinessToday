import { ideasLabel } from '$lib/data/ideas/ideasPage';

export const ideasTitle = ideasLabel;
export const ideasPurpose =
	'The stage before a project: a summary, the detail and the kind of software. ' +
	'An idea has no goals and no tasks until it is promoted to a project.';
export const noIdeasYet = 'No ideas yet. Add one, or move a project on hold here.';
export const noIdeasInCategory = 'No ideas in this category.';
export const newIdeaLabel = 'New idea';
export const moveProjectLabel = 'Move a project here';
export const promoteLabel = 'Promote to a project';
export const wasProjectLabel = 'Was a project';
export const noProjectsOnHold = 'None of your projects is on hold. Put a project on hold from its Edit form, then move it here.';
export const movingKeepsEverything =
	'The project leaves the projects list and waits here as an idea. ' +
	'Its goals, tasks and history are kept, and come back when the idea is promoted.';
export const promotingProjectBack =
	'This idea was a project. Promoting it puts that project back on the projects list, in Scoping, ' +
	'with its goals, tasks and history as they were.';
export const promotingNewIdea = 'Promoting this idea starts a new project of yours, in Scoping, named by the summary and described by the detail.';

export function deletionWarningFor(summary: string): string {
	return `"${summary}" is deleted for good.`;
}
export const rankLabel = 'Rank';

export function moveIdeaLabel(moveLabel: string, summary: string): string {
	return `${moveLabel}: ${summary}`;
}
