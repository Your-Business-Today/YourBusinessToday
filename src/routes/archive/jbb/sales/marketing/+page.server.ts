import { readMarketingIn } from '$lib/server/legacyArchives/jbb/sales/marketingReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const marketing = archive === null ? null : await readMarketingIn(locals.supabase, archive);
	return { marketing };
};
