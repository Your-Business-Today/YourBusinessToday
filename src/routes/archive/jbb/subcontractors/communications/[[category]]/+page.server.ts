import { communicationFamilies } from '$lib/legacyArchives/jbb/communications/communicationFamilies';
import { loadFamilyCommunications } from '$lib/server/legacyArchives/jbb/communications/communicationsPages';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadFamilyCommunications(locals.supabase, archive, communicationFamilies.subcontractors, params.category);
};
