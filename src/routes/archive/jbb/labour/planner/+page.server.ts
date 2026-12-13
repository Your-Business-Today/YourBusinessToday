import { readWeekPlan } from '$lib/server/legacyArchives/jbb/labour/weekPlanReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const plan = archive === null ? null : await readWeekPlan(locals.supabase, archive, url.searchParams.get('week'));
	return { plan };
};
