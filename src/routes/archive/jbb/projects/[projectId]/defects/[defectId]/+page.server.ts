import { loadDefect } from '$lib/server/legacyArchives/jbb/defects/defectPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadDefect(locals.supabase, archive, params.projectId, params.defectId);
};
