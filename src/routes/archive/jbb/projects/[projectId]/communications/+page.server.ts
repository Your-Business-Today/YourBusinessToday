import { loadProjectCommunications } from '$lib/server/legacyArchives/jbb/communications/communicationsPages';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	return loadProjectCommunications(locals.supabase, archive, params.projectId, url);
};
