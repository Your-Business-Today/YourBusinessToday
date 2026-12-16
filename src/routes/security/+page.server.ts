import { requireStaff } from '$lib/server/auth/requireStaff';
import { readTrustAndSecurityPage } from '$lib/server/trustFacts/readTrustAndSecurityPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireStaff(locals);
	return { trustAndSecurityPage: await readTrustAndSecurityPage(locals.supabase) };
};
