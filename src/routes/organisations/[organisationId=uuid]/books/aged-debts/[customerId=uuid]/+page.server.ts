import { readCustomerChasesOnPage } from '$lib/server/books/chases/customerChasesOnPage';
import { pressing } from '$lib/server/books/presses/booksPress';
import { chasePresses } from '$lib/server/books/presses/chasePresses';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { booksOrganisation } = await parent();
	return readCustomerChasesOnPage(locals, booksOrganisation.id, params.customerId);
};

export const actions = {
	recordChase: pressing(chasePresses.recordChase),
	holdInvoice: pressing(chasePresses.holdInvoice),
	releaseHold: pressing(chasePresses.releaseHold)
} satisfies Actions;
