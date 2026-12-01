import { findWatchList } from '$lib/server/news/newsWatchList';
import { readNewsStoriesFor } from '$lib/server/news/readNewsPage';
import { requirePortalNews } from '$lib/server/portal/requirePortalNews';
import { portalRaiseProjects } from '$lib/server/portal/portalRaiseProjects';
import { portalNewsActions } from './portalNewsActions';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { visitor, organisationId, accountId, service } = await requirePortalNews(locals);
	const [watchList, stories, projects] = await Promise.all([
		findWatchList(service, organisationId),
		readNewsStoriesFor(service, { organisationId, accountId }),
		portalRaiseProjects(locals.supabase, visitor.clientId)
	]);
	return { visitor, watchList, stories, projects };
};

export const actions = portalNewsActions;
