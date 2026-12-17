import { askedPeriodOf } from '$lib/data/books/page/booksPeriodQuery';
import { ukClockAt } from '$lib/data/ukClock';
import { readVatReturnOnPage } from '$lib/server/books/vatReturn/vatReturnOnPage';
import { readHmrcOnVatPage } from '$lib/server/books/hmrc/hmrcOnVatPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { vatReturnPresses } from '$lib/server/books/presses/vatReturnPresses';
import { hmrcPresses } from '$lib/server/books/presses/hmrcPresses';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read its ledger. */
export const load: PageServerLoad = async ({ parent, url }) => {
	const { booksOrganisation } = await parent();
	const today = ukClockAt(new Date()).date;
	const supabase = supabaseServiceClient();
	const vatReturn = await readVatReturnOnPage(supabase, booksOrganisation.id, askedPeriodOf(url.searchParams), today);
	return { ...vatReturn, hmrc: await readHmrcOnVatPage(supabase, booksOrganisation.id, vatReturn.period) };
};

export const actions = {
	markFiled: pressing(vatReturnPresses.markFiled),
	...hmrcPresses
} satisfies Actions;
