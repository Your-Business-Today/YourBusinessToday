import { readRateLibraryIn } from '$lib/server/legacyArchives/jbb/stock/stockReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const library = archive === null ? { rates: [], staleCount: 0 } : await readRateLibraryIn(locals.supabase, archive);
	return library;
};
