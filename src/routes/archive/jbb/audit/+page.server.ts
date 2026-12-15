import { loadAuditTrail } from '$lib/server/legacyArchives/jbb/communications/auditTrailPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	return loadAuditTrail(locals.supabase, archive, url);
};
