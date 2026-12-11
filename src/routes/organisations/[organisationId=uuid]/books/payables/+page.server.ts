import { readPayablesOnPage } from '$lib/server/books/payables/payablesOnPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { payablePresses } from '$lib/server/books/presses/payablePresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { booksOrganisation } = await parent();
	return readPayablesOnPage(locals, booksOrganisation.id);
};

export const actions = {
	approveBill: pressing(payablePresses.approveBill),
	holdBill: pressing(payablePresses.holdBill)
} satisfies Actions;
