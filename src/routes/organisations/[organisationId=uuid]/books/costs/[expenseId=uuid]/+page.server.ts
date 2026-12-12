import { readCostMappingOnPage } from '$lib/server/books/costMapping/costMappingOnPage';
import { booksCostsPathOf } from '$lib/data/books/page/booksPaths';
import { pressing, pressingThenListing } from '$lib/server/books/presses/booksPress';
import { moneyOutPresses } from '$lib/server/books/presses/moneyOutPresses';
import { costMappingPresses } from '$lib/server/books/presses/costMappingPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { booksOrganisation } = await parent();
	return readCostMappingOnPage(locals.supabase, booksOrganisation.id, params.expenseId);
};

export const actions = {
	mapCost: pressing(costMappingPresses.mapCost),
	deleteCost: pressingThenListing(moneyOutPresses.deleteCost, booksCostsPathOf)
} satisfies Actions;
