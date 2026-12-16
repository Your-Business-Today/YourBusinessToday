import { loadRegisters } from '$lib/server/legacyArchives/jbb/registers/registersPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	return loadRegisters(locals.supabase, archive, url);
};
