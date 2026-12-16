import { readFormFoldersIn } from '$lib/server/legacyArchives/jbb/forms/formsReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const folders = archive === null ? [] : await readFormFoldersIn(locals.supabase, archive);
	return { folders };
};
