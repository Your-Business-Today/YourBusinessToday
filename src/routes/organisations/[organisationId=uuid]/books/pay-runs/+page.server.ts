import { readPayRunsOnPage } from '$lib/server/books/payRuns/payRunsOnPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { payRunPresses } from '$lib/server/books/presses/payRunPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent, url }) => {
	const { booksOrganisation } = await parent();
	return readPayRunsOnPage(booksOrganisation.id, url.searchParams);
};

export const actions = {
	drawUpPayRun: pressing(payRunPresses.drawUpPayRun),
	withdrawPayRun: pressing(payRunPresses.withdrawPayRun)
} satisfies Actions;
