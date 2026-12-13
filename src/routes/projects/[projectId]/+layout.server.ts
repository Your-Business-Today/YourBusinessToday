import { readLegacyDataTabShown } from '$lib/server/legacyArchives/legacyDataTab';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, params }) => ({
	holdsLegacyArchive: await readLegacyDataTabShown(locals.supabase, params.projectId)
});
