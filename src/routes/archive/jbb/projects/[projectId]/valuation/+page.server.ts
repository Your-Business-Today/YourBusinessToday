import { error } from '@sveltejs/kit';
import { readValuationOfProject } from '$lib/server/legacyArchives/jbb/valuations/projectValuationReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const valuation = await readValuationOfProject(locals.supabase, archive, params.projectId, url.searchParams.get('claim'));
	if (valuation === null) error(notFound, noSuchProject);
	return valuation;
};
