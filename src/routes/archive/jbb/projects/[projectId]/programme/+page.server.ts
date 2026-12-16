import { error } from '@sveltejs/kit';
import { readProgrammeOfProject } from '$lib/server/legacyArchives/jbb/programme/archivedProgrammeReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const programme = await readProgrammeOfProject(locals.supabase, archive, params.projectId);
	if (programme === null) error(notFound, noSuchProject);
	return programme;
};
