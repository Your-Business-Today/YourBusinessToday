import { loadHsAudit } from '$lib/server/legacyArchives/jbb/hs/hsAuditPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadHsAudit(locals.supabase, archive, params.projectId, params.hsAuditId);
};
