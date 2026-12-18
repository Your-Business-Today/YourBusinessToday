import { readCisReturnOnPage } from '$lib/server/books/cis/cisReturnOnPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { cisPresses } from '$lib/server/books/presses/cisPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, parent }) => {
	const { booksOrganisation } = await parent();
	return readCisReturnOnPage(locals.supabase, booksOrganisation.id, params.taxMonth);
};

export const actions = {
	markCisReturnFiled: pressing(cisPresses.markCisReturnFiled),
	sendCisReturnToHmrc: pressing(cisPresses.sendCisReturnToHmrc),
	checkCisReturnWithHmrc: pressing(cisPresses.checkCisReturnWithHmrc)
} satisfies Actions;
