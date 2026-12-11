import { readMoneyInChoices } from '$lib/server/books/presses/moneyInChoices';
import { draftInvoiceAndOpenIt } from '$lib/server/books/presses/moneyInActions';
import { booksInvoicesPathOf } from '$lib/data/books/page/booksPaths';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read what a draft can be made of. */
export const load: PageServerLoad = async ({ parent }) => {
	const { booksOrganisation } = await parent();
	const choices = await readMoneyInChoices(supabaseServiceClient(), booksOrganisation);
	return { choices, invoicesHref: booksInvoicesPathOf(booksOrganisation.id) };
};

export const actions = { draftInvoice: draftInvoiceAndOpenIt } satisfies Actions;
