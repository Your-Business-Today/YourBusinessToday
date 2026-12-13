export const unknownIdea = 'No idea waiting has that id. list_ideas lists each with its id.';
export const ideaHoldsProject = 'This idea was a project, which it still holds with its goals and tasks, so it is not deleted. Promote it to bring the project back.';
export const projectAlreadyIdea = 'That project is already on the Ideas page.';
export const onlyItsPeoplePromote = 'This idea was a project, and only the people on that project can promote it.';
export const noProjectToMove = 'No project you are on has that id.';
export const ideaAdded = 'Idea added.';
export const ideaSaved = 'Idea saved.';
export const ideaDeleted = 'Idea deleted.';

export function onlyOnHoldMoves(projectName: string): string {
	return `Only a project on hold moves to Ideas. Put "${projectName}" on hold first.`;
}

export function movedToIdeas(projectName: string): string {
	return `"${projectName}" moved to Ideas. It is off the projects list, with its goals, tasks and history kept for the day it is promoted.`;
}

/** What a promotion says: a project that came back, or a new one. */
export function promotedWords(promoted: { projectName: string; wasProjectBefore: boolean }): string {
	if (promoted.wasProjectBefore) return `"${promoted.projectName}" is a project again, in Scoping, with everything it held.`;
	return `"${promoted.projectName}" is now a project of yours, in Scoping.`;
}
export const ideaMoved = 'Idea moved.';
export const ideaCannotMove = 'That idea is already as far as it goes in the list as shown.';
