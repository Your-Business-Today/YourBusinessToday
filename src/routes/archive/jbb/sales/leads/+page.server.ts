import { loadLeadRegister } from '$lib/server/legacyArchives/jbb/sales/leadRegisterPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	return { register: await loadLeadRegister(locals.supabase, archive, url) };
};
