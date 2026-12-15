import { readCostMappingOnPage } from '$lib/server/books/costMapping/costMappingOnPage';
import { booksCostsPathOf, booksSupplierPathOf } from '$lib/data/books/page/booksPaths';
import { readBillCisOnPage } from '$lib/server/books/cis/cisOnPage';
import { cisPresses } from '$lib/server/books/presses/cisPresses';
import { pressing, pressingThenListing } from '$lib/server/books/presses/booksPress';
import { moneyOutPresses } from '$lib/server/books/presses/moneyOutPresses';
import { costMappingPresses } from '$lib/server/books/presses/costMappingPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { booksOrganisation } = await parent();
	const [costMapping, cis] = await Promise.all([
		readCostMappingOnPage(locals.supabase, booksOrganisation.id, params.expenseId),
		readBillCisOnPage(locals.supabase, booksOrganisation.id, params.expenseId)
	]);
	const supplierHref = cis.supplierId === null ? null : booksSupplierPathOf(booksOrganisation.id, cis.supplierId);
	return { ...costMapping, cis, supplierHref };
};

export const actions = {
	mapCost: pressing(costMappingPresses.mapCost),
	takeCisOnBill: pressing(cisPresses.takeCisOnBill),
	deleteCost: pressingThenListing(moneyOutPresses.deleteCost, booksCostsPathOf)
} satisfies Actions;
