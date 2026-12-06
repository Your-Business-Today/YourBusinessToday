import { addRaisedTodo } from '$lib/server/todos/raiseCompanyTodo';
import { companyHeldBy } from '$lib/server/todos/companyTodoHolder';
import { newsSourceLabels, type NewsStory } from '$lib/data/news/newsStoryRules';
import { storyRaiseRefusals, type StoryRaise } from '$lib/data/news/storyRaiseRules';
import { findNewsStory } from './findNewsStory';
import type { NewsReader } from './readNewNewsStories';
import type { Refusal } from '$lib/server/portal/portalFormReading';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Raises a story as a task on a project the door has already let the person raise on; a refusal, or null once raised. */
export type StoryTaskRaiser = (projectId: string, title: string, details: string) => Promise<Refusal | null>;

/** What was raised, said back to the person. */
export type RaisedStory = { message: string };

const raisedAsTodo = 'Added to your to-dos, with the story’s link.';
const raisedAsTask = 'Raised as a task on the project, with the story’s link.';

/**
 * Raises the story as the person's to-do, carrying the news's company where they may hold it, or, through the
 * door's own raiser, as a task, carrying its link either way.
 */
export async function raiseNewsStory(
	supabase: SupabaseClient,
	reader: NewsReader,
	raise: StoryRaise,
	raiseTask: StoryTaskRaiser
): Promise<RaisedStory | Refusal> {
	const story = await findNewsStory(supabase, reader.organisationId, raise.storyId);
	if (story === null) return { refusal: storyRaiseRefusals.story };
	const details = storyRaiseDetails(story);
	if (raise.projectId === null) {
		const organisationId = await companyHeldBy(reader.accountId, reader.organisationId);
		const place = { ownerAccountId: reader.accountId, projectId: null, taskId: null, organisationId };
		await addRaisedTodo(supabase, place, { title: raise.title, notes: details }, reader.accountId);
		return { message: raisedAsTodo };
	}
	const refusal = await raiseTask(raise.projectId, raise.title, details);
	if (refusal !== null) return refusal;
	return { message: raisedAsTask };
}

/** The lines a raised story carries: its link first, then where it came from and why it matched. */
export function storyRaiseDetails(story: NewsStory): string {
	const lines = [story.link, `From the Business News, ${newsSourceLabels[story.source]}: ${story.headline}`];
	if (story.matchReason !== '') lines.push(`Why it matched: ${story.matchReason}`);
	if (story.note !== '') lines.push(story.note);
	return lines.join('\n\n');
}
