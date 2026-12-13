import { readLabourOverview } from '$lib/server/legacyArchives/jbb/labour/labourOverviewReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const overview = archive === null ? null : await readLabourOverview(locals.supabase, archive, url.searchParams.get('month'));
	return { overview };
};
