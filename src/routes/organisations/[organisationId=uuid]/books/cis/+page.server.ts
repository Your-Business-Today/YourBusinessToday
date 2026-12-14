import { findCisContractor } from '$lib/server/books/cis/cisContractors';
import { readReturnMonthsToToday } from '$lib/server/books/cis/cisReturns';
import { pressing } from '$lib/server/books/presses/booksPress';
import { cisPresses } from '$lib/server/books/presses/cisPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	const [contractor, months] = await Promise.all([findCisContractor(locals.supabase, booksOrganisation.id), readReturnMonthsToToday(locals.supabase, booksOrganisation.id)]);
	return { contractor, months };
};

export const actions = { keepCisContractor: pressing(cisPresses.keepCisContractor) } satisfies Actions;
