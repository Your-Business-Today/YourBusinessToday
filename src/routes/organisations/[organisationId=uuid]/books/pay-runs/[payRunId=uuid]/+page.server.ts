import { readPayRunOnPage } from '$lib/server/books/payRuns/payRunOnPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { payRunPresses } from '$lib/server/books/presses/payRunPresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, parent }) => {
	const { booksOrganisation } = await parent();
	return readPayRunOnPage(locals, booksOrganisation.id, params.payRunId);
};

export const actions = { approvePayRun: pressing(payRunPresses.approvePayRun) } satisfies Actions;
