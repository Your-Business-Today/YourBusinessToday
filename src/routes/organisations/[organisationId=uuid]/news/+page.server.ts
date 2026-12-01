import { findWatchList } from '$lib/server/news/newsWatchList';
import { readWatchListSuggestions } from '$lib/server/news/readWatchListSuggestions';
import { readNewsStoriesFor } from '$lib/server/news/readNewsPage';
import { getProjectsOfOrganisation } from '$lib/server/projects/getProjectsOfOrganisation';
import { requireUser } from '$lib/server/auth/requireUser';
import { newsWatchListActions } from './newsWatchListActions';
import { newsStoryFormActions } from './newsStoryFormActions';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, parent }) => {
	const { canKeepWatchList } = await parent();
	const user = await requireUser(locals);
	const organisationId = params.organisationId;
	const reader = { organisationId, accountId: user.id };
	const [watchList, stories, projects] = await Promise.all([
		findWatchList(locals.supabase, organisationId),
		readNewsStoriesFor(locals.supabase, reader),
		getProjectsOfOrganisation(locals.supabase, organisationId)
	]);
	if (!canKeepWatchList) return { watchList, stories, projects, suggestions: [] };
	const suggestions = await readWatchListSuggestions(locals.supabase, organisationId, watchList);
	return { watchList, stories, projects, suggestions };
};

export const actions = { ...newsWatchListActions, ...newsStoryFormActions };
