import { readOutbox } from '$lib/server/approaches/readOutbox';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireStaff(locals);
	const entries = await readOutbox(locals.supabase);
	return { entries };
};
