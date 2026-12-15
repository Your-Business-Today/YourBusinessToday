import { error } from '@sveltejs/kit';
import { readUsefulInformationOf } from '$lib/server/legacyArchives/jbb/usefulInformation/usefulInformationReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const information = await readUsefulInformationOf(locals.supabase, archive, params.projectId);
	if (information === null) error(notFound, noSuchProject);
	return information;
};
