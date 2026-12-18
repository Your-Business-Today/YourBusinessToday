import { requireAdmin } from '$lib/server/admin/requireAdmin';
import { findCompanyMailReceived } from '$lib/server/companyMail/findCompanyMailReceived';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await requireAdmin(locals);
	return { received: await findCompanyMailReceived(locals.supabase) };
};
