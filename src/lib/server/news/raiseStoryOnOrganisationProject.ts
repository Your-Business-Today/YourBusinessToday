import { createSupportTask } from '$lib/server/support/createSupportTask';
import { getProject } from '$lib/server/projects/getProject';
import type { StoryTaskRaiser } from './raiseNewsStory';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The role a story raised from the News page is asked in, on the task's user story. */
export const newsReaderRole = 'reader of the Business News';

const noSuchProject = { refusal: 'There is no such project for this organisation.' };

/** Raises a story as a request on one of the organisation's projects, on the person's own account. */
export function raiseStoryOnOrganisationProject(supabase: SupabaseClient, accountId: string): StoryTaskRaiser {
	return async (projectId, title, details) => {
		const project = await getProject(supabase, projectId);
		if (project === null) return noSuchProject;
		const seed = { goalId: null, parentTaskId: null, title, want: details, benefit: '', raiserRole: newsReaderRole };
		await createSupportTask(supabase, project, seed, accountId);
		return null;
	};
}
