import { booksCostsPathOf } from '$lib/data/books/page/booksPaths';
import { readCostsToMap } from '$lib/server/books/costMapping/readCostMappings';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	return { costs: await readCostsToMap(locals.supabase, booksOrganisation.id), costsHref: booksCostsPathOf(booksOrganisation.id) };
};
