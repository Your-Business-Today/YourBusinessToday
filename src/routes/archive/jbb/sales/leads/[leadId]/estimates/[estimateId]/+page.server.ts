import { loadEstimate } from '$lib/server/legacyArchives/jbb/sales/estimatePage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadEstimate(locals.supabase, archive, params.leadId, params.estimateId);
};
