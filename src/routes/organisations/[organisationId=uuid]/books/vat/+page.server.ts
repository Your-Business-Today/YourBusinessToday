import { askedPeriodOf } from '$lib/data/books/page/booksPeriodQuery';
import { ukClockAt } from '$lib/data/ukClock';
import { readVatReturnOnPage } from '$lib/server/books/vatReturn/vatReturnOnPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { vatReturnPresses } from '$lib/server/books/presses/vatReturnPresses';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read its ledger. */
export const load: PageServerLoad = async ({ parent, url }) => {
	const { booksOrganisation } = await parent();
	const today = ukClockAt(new Date()).date;
	return readVatReturnOnPage(supabaseServiceClient(), booksOrganisation.id, askedPeriodOf(url.searchParams), today);
};

export const actions = {
	markFiled: pressing(vatReturnPresses.markFiled)
} satisfies Actions;
