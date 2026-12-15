import { loadBuildingControl } from '$lib/server/legacyArchives/jbb/buildingControl/buildingControlPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadBuildingControl(locals.supabase, archive, params.projectId);
};
