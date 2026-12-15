import { loadInspection } from '$lib/server/legacyArchives/jbb/buildingControl/inspectionPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadInspection(locals.supabase, archive, params.projectId, params.inspectionId);
};
