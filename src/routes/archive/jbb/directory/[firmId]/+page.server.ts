import { loadFirm } from '$lib/server/legacyArchives/jbb/directory/firmPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadFirm(locals.supabase, archive, params.firmId);
};
