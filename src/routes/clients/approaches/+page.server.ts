import { approachFormActions } from '$lib/server/approaches/approachFormActions';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { loadApproachesPage } from '$lib/server/approaches/loadApproachesPage';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireStaff(locals);
	const [page, flags] = await Promise.all([loadApproachesPage(locals.supabase), getProfileFlags(locals.supabase)]);
	return { ...page, isAdmin: flags.isAdmin };
};

export const actions: Actions = { ...approachFormActions };
