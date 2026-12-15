import { readFormLinksIn, readFormPacksIn } from '$lib/server/legacyArchives/jbb/forms/formLinksReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	if (archive === null) return { links: [], packs: [] };
	const [links, packs] = await Promise.all([readFormLinksIn(locals.supabase, archive), readFormPacksIn(locals.supabase, archive)]);
	return { links, packs };
};
