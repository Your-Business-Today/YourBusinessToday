import { redirect } from '@sveltejs/kit';
import { InvoiceStatuses } from '$lib/data/books/invoiceStatuses';
import { booksInvoicePathOf } from '$lib/data/books/page/booksPaths';
import { draftInvoiceValuesOf } from '$lib/data/books/presses/draftInvoiceValues';
import { findInvoiceInFull } from '$lib/server/books/invoices';
import { changeDraftAndOpenIt } from '$lib/server/books/presses/moneyInActions';
import { readMoneyInChoices } from '$lib/server/books/presses/moneyInChoices';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const httpSeeOther = 303;

/** The draft as it stands, to change; the layout has let the person into the books, and an invoice past its draft goes back to its page. */
export const load: PageServerLoad = async ({ parent, params }) => {
	const { booksOrganisation } = await parent();
	const service = supabaseServiceClient();
	const invoiceHref = booksInvoicePathOf(booksOrganisation.id, params.invoiceId);
	const invoice = await findInvoiceInFull(service, booksOrganisation.id, params.invoiceId);
	const isDraft = invoice?.status === InvoiceStatuses.draft;
	if (invoice === null || !isDraft) redirect(httpSeeOther, invoiceHref);
	const choices = await readMoneyInChoices(service, booksOrganisation);
	return { choices, values: draftInvoiceValuesOf(invoice), invoiceHref };
};

export const actions = { changeDraftInvoice: changeDraftAndOpenIt } satisfies Actions;
