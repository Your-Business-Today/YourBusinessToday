import { error } from '@sveltejs/kit';
import { readContractorsReportsOfProject } from '$lib/server/legacyArchives/jbb/contractorsReports/contractorsReportsReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const listed = await readContractorsReportsOfProject(locals.supabase, archive, params.projectId);
	if (listed === null) error(notFound, noSuchProject);
	return listed;
};
