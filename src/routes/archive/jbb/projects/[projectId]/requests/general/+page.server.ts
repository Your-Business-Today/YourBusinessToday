import { RequestRegisters } from '$lib/legacyArchives/jbb/requests/requestRegister';
import { loadRequestRegister } from '$lib/server/legacyArchives/jbb/requests/requestRegisterPage';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params, url }) => {
	const { archive } = await parent();
	return loadRequestRegister(locals.supabase, archive, params.projectId, url, RequestRegisters.general);
};
