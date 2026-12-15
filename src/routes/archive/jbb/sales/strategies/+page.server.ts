import { readStrategiesIn } from '$lib/server/legacyArchives/jbb/sales/strategiesReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const strategies = archive === null ? [] : await readStrategiesIn(locals.supabase, archive);
	return { strategies };
};
