import { error } from '@sveltejs/kit';
import { readBoqOf } from '$lib/server/legacyArchives/jbb/stock/stockReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const boq = await readBoqOf(locals.supabase, archive, params.projectId);
	if (boq === null) error(notFound, noSuchProject);
	return boq;
};
