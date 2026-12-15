import { readComplianceRegisterIn } from '$lib/server/legacyArchives/jbb/compliance/complianceRegisterReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const rows = archive === null ? [] : await readComplianceRegisterIn(locals.supabase, archive);
	return { rows };
};
