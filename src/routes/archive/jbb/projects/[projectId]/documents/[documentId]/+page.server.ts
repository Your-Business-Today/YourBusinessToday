import { loadDocument } from '$lib/server/legacyArchives/jbb/documents/documentPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadDocument(locals.supabase, archive, params.projectId, params.documentId);
};
