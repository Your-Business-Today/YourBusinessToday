import { ukClockAt } from '$lib/data/ukClock';
import { booksCostsPathOf } from '$lib/data/books/page/booksPaths';
import { pressingThenListing } from '$lib/server/books/presses/booksPress';
import { moneyOutPresses } from '$lib/server/books/presses/moneyOutPresses';
import { readMoneyOutChoices } from '$lib/server/books/presses/moneyOutChoices';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { findSuppliers } from '$lib/server/books/suppliers/suppliers';
import type { Actions, PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read what a cost is coded to. */
export const load: PageServerLoad = async ({ parent }) => {
	const { booksOrganisation } = await parent();
	const supabase = supabaseServiceClient();
	const [coding, suppliers] = await Promise.all([
		readMoneyOutChoices(supabase, booksOrganisation.id, ukClockAt(new Date()).date),
		findSuppliers(supabase, booksOrganisation.id)
	]);
	const choices = { ...coding, supplierNames: suppliers.map((supplier) => supplier.name) };
	return { choices, costsHref: booksCostsPathOf(booksOrganisation.id) };
};

export const actions = { recordCost: pressingThenListing(moneyOutPresses.recordCost, booksCostsPathOf) } satisfies Actions;
