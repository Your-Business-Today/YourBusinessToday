import { getPortalProjects } from './getPortalProjects';
import { raisePortalRequest } from './raisePortalRequest';
import { isRefusal } from './portalFormReading';
import type { RaiseProject } from '$lib/data/news/storyRaiseRules';
import type { StoryTaskRaiser } from '$lib/server/news/raiseNewsStory';
import type { PortalVisitor } from '$lib/portal/portalVisitor';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The projects a contact may raise a story on: the ones YBT runs for their client, read on their own account. */
export async function portalRaiseProjects(supabase: SupabaseClient, clientId: string): Promise<RaiseProject[]> {
	const projects = await getPortalProjects(supabase, clientId);
	return projects.map(({ id, name }) => ({ id, name }));
}

/** Raises a story as a request on one of the contact's projects, as a request typed on the portal is raised. */
export function raiseStoryAsPortalRequest(accountId: string, visitor: PortalVisitor): StoryTaskRaiser {
	return async (projectId, title, details) => {
		const seed = { title, want: details, benefit: '' };
		const raised = await raisePortalRequest(accountId, projectId, seed, visitor.role);
		if (isRefusal(raised)) return raised;
		return null;
	};
}
