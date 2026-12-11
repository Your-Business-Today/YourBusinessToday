import { ukClockAt } from '$lib/data/ukClock';
import { booksCashflowPathOf } from '$lib/data/books/page/cashflowWeekPaths';
import { forecastAgainstActualOnPage } from '$lib/server/books/cashflowSnapshots/snapshotsOnPage';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read its snapshots. */
export const load: PageServerLoad = async ({ parent }) => {
	const { booksOrganisation } = await parent();
	const reading = await forecastAgainstActualOnPage(supabaseServiceClient(), booksOrganisation.id, ukClockAt(new Date()).date);
	return { ...reading, cashflowHref: booksCashflowPathOf(booksOrganisation.id) };
};
