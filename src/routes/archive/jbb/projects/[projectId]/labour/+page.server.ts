import { error } from '@sveltejs/kit';
import { readLabourOfProject } from '$lib/server/legacyArchives/jbb/labour/archivedProjectLabourReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const labour = await readLabourOfProject(locals.supabase, archive, params.projectId, url.searchParams.get('week'));
	if (labour === null) error(notFound, noSuchProject);
	return labour;
};
