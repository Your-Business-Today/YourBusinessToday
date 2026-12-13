import { error } from '@sveltejs/kit';
import { readProgressOfProject } from '$lib/server/legacyArchives/jbb/progress/archivedProgressReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const progress = await readProgressOfProject(locals.supabase, archive, params.projectId);
	if (progress === null) error(notFound, noSuchProject);
	return progress;
};
