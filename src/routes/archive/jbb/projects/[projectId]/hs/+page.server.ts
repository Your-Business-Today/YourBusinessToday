import { loadHsRegister } from '$lib/server/legacyArchives/jbb/hs/hsPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	return loadHsRegister(locals.supabase, archive, params.projectId, url);
};
