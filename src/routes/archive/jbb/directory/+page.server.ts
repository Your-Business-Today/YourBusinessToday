import { loadDirectory } from '$lib/server/legacyArchives/jbb/directory/directoryPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	return loadDirectory(locals.supabase, archive, url);
};
