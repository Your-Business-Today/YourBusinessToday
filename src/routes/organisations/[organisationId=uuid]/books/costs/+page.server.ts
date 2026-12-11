import { readCostRows } from '$lib/server/books/costRows';
import { pressing } from '$lib/server/books/presses/booksPress';
import { moneyOutPresses } from '$lib/server/books/presses/moneyOutPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	return { costs: await readCostRows(locals.supabase, booksOrganisation.id) };
};

export const actions = { payCost: pressing(moneyOutPresses.payCost) } satisfies Actions;
