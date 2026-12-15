import { loadSiteInstructions } from '$lib/server/legacyArchives/jbb/instructions/siteInstructionsPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadSiteInstructions(locals.supabase, archive, params.projectId);
};
