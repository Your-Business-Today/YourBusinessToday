import { loadLead } from '$lib/server/legacyArchives/jbb/sales/leadPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadLead(locals.supabase, archive, params.leadId);
};
