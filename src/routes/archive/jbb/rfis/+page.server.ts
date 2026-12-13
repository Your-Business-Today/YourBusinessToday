import { readRfisAcrossProjects } from '$lib/server/legacyArchives/jbb/requests/archivedRequestsReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const rfis = archive === null ? [] : await readRfisAcrossProjects(locals.supabase, archive);
	return { rfis };
};
