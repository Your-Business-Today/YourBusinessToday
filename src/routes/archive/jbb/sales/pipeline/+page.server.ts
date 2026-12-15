import { loadSalesPipeline } from '$lib/server/legacyArchives/jbb/sales/pipelinePage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	return { pipeline: await loadSalesPipeline(locals.supabase, archive) };
};
