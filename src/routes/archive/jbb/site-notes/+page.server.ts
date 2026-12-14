import { readSiteNotes } from '$lib/server/legacyArchives/jbb/progress/archivedSiteNotesReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const siteNotes = archive === null ? [] : await readSiteNotes(locals.supabase, archive);
	return { siteNotes };
};
