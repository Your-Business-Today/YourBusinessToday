import { loadDocuments } from '$lib/server/legacyArchives/jbb/documents/documentsPage';
import { isApprovedOnlyAt } from '$lib/legacyArchives/jbb/documents/documentRows';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	return loadDocuments(locals.supabase, archive, params.projectId, isApprovedOnlyAt(url));
};
