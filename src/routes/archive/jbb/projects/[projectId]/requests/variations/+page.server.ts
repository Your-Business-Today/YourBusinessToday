import { loadVariationRegister } from '$lib/server/legacyArchives/jbb/variations/variationRegisterPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	return loadVariationRegister(locals.supabase, archive, params.projectId, url);
};
