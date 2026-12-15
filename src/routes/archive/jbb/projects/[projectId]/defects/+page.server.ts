import { loadDefects } from '$lib/server/legacyArchives/jbb/defects/defectsPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadDefects(locals.supabase, archive, params.projectId);
};
