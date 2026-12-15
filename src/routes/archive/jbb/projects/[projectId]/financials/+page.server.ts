import { error } from '@sveltejs/kit';
import { readFinancialsOf } from '$lib/server/legacyArchives/jbb/financials/projectFinancialsReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const financials = await readFinancialsOf(locals.supabase, archive, params.projectId);
	if (financials === null) error(notFound, noSuchProject);
	return financials;
};
