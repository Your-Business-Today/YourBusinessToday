import { readWorkersIn } from '$lib/server/legacyArchives/jbb/labour/archivedWorkersReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const workers = archive === null ? [] : await readWorkersIn(locals.supabase, archive);
	return { workers };
};
