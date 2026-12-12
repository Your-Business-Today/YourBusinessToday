import { requireStaff } from '$lib/server/auth/requireStaff';
import { findProjectsOnHold } from '$lib/server/ideas/findProjectsOnHold';
import { ideaPresses } from '$lib/server/ideas/ideaPresses';
import { projectToMoveOn } from '$lib/data/ideas/ideasPage';
import { findIdeas } from '$lib/server/ideas/keptIdeas';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	await requireStaff(locals);
	const [ideas, projectsOnHold] = await Promise.all([findIdeas(locals.supabase), findProjectsOnHold(locals.supabase)]);
	return { ideas, projectsOnHold, projectToMoveId: projectToMoveOn(url) };
};

export const actions: Actions = ideaPresses;
