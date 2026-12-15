import { readCostCodesIn } from '$lib/server/legacyArchives/jbb/stock/stockReader';
import type { PageServerLoad } from './$types';

const showingRetired = '1';

export const load: PageServerLoad = async ({ locals, parent, url }) => {
	const { archive } = await parent();
	const isShowingRetired = url.searchParams.get('retired') === showingRetired;
	const codes = archive === null ? [] : await readCostCodesIn(locals.supabase, archive, isShowingRetired);
	return { codes, isShowingRetired };
};
