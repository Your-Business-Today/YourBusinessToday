import { error } from '@sveltejs/kit';
import { readProjectActivityOf } from '$lib/server/legacyArchives/jbb/activity/projectActivityReader';
import type { PageServerLoad } from './$types';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	if (archive === null) error(notFound, noSuchProject);
	const activity = await readProjectActivityOf(locals.supabase, archive, params.projectId);
	if (activity === null) error(notFound, noSuchProject);
	return activity;
};
