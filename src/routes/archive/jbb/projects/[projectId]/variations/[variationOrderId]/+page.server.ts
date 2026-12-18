import { loadVariationRecord } from '$lib/server/legacyArchives/jbb/variations/variationRecordPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadVariationRecord(locals.supabase, archive, params.projectId, params.variationOrderId);
};
