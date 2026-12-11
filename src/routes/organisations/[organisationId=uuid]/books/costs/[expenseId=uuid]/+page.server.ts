import { readCostMappingOnPage } from '$lib/server/books/costMapping/costMappingOnPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { costMappingPresses } from '$lib/server/books/presses/costMappingPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { booksOrganisation } = await parent();
	return readCostMappingOnPage(locals.supabase, booksOrganisation.id, params.expenseId);
};

export const actions = { mapCost: pressing(costMappingPresses.mapCost) } satisfies Actions;
