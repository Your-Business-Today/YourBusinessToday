import { isUuid } from '$lib/data/isUuid';
import { portalRequestLimits } from '$lib/portal/portalRequest';

/** Where a story is raised: the person's own to-do list, or a task on one of the organisation's projects. */
export const raiseToTodo = 'todo';

/** The longest title a raised story may carry: a portal request's and a to-do's limit, which are the same. */
export const storyRaiseLimits = { longestTitle: portalRequestLimits.titleLength } as const;

/** A project a story may be raised on, as the raise form lists it. */
export type RaiseProject = { id: string; name: string };

/** A story to raise, as checked: which story, what to call it, and the project or null for a to-do. */
export type StoryRaise = { storyId: string; title: string; projectId: string | null };

export const storyRaiseRefusals = {
	story: 'Which story is this? Raise it from its row on the News page.',
	title: `Give it a title of 1 to ${storyRaiseLimits.longestTitle} characters.`,
	destination: 'Raise it as a to-do or on one of the projects listed.'
} as const;

/** The raise as typed, checked against the projects the person may raise on, or a sentence naming what does not fit. */
export function validateStoryRaise(read: (field: string) => string, projects: RaiseProject[]): StoryRaise | string {
	const storyId = read('storyId');
	const title = read('title');
	const destination = read('raiseTo');
	if (!isUuid(storyId)) return storyRaiseRefusals.story;
	if (title === '' || title.length > storyRaiseLimits.longestTitle) return storyRaiseRefusals.title;
	if (destination === raiseToTodo) return { storyId, title, projectId: null };
	const isListedProject = projects.some((project) => project.id === destination);
	if (!isListedProject) return storyRaiseRefusals.destination;
	return { storyId, title, projectId: destination };
}
