import { ukClockAt } from '$lib/data/ukClock';
import { readCashflowWeekOnPage } from '$lib/server/books/cashflowWeeks/cashflowWeekOnPage';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read the week. */
export const load: PageServerLoad = async ({ parent, params, url }) => {
	const { booksOrganisation } = await parent();
	const asked = { asAt: ukClockAt(new Date()).date, weekOf: params.weekOf, searchParams: url.searchParams };
	return readCashflowWeekOnPage(supabaseServiceClient(), booksOrganisation.id, asked);
};
