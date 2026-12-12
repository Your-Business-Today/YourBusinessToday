import { booksInvoiceChangePathOf, booksInvoicePdfPathOf, booksInvoicesPathOf } from '$lib/data/books/page/booksPaths';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { requireBooksInvoiceDocument } from '$lib/server/books/booksInvoiceDocument';
import { readInvoiceRedating, redateInvoiceFromForm } from '$lib/server/books/invoiceRedatingPage';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { pressing, pressingThenListing } from '$lib/server/books/presses/booksPress';
import { moneyInPresses } from '$lib/server/books/presses/moneyInPresses';
import { approvalPresses } from '$lib/server/books/presses/approvalPresses';
import { readInvoiceApprovalOnPage } from '$lib/server/books/approvals/approvalOnPage';
import { readInvoiceCosts } from '$lib/server/books/costMapping/readInvoiceCosts';
import { findInvoiceQuoteSource } from '$lib/server/leadQuotes/billing/quoteInvoicingRecords';
import type { Actions, PageServerLoad } from './$types';

/**
 * Any of the organisation's invoices, a draft included, to the people the Books page lets in, with its PDF to download;
 * the layout has let them in, so the service client may read whether its date may change and the history of its date.
 */
export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { booksOrganisation } = await parent();
	const document = await requireBooksInvoiceDocument(locals.supabase, booksOrganisation.id, params.invoiceId);
	const pdfHref = booksInvoicePdfPathOf(booksOrganisation.id, document.invoiceId);
	const redating = await readInvoiceRedating(supabaseServiceClient(), booksOrganisation.id, document.invoiceId);
	const approval = await readInvoiceApprovalOnPage(locals, booksOrganisation.id, document.invoiceId);
	const carried = await readInvoiceCosts(locals.supabase, booksOrganisation.id, document.invoiceId);
	const changeHref = booksInvoiceChangePathOf(booksOrganisation.id, document.invoiceId);
	const quoteSource = await findInvoiceQuoteSource(supabaseServiceClient(), booksOrganisation.id, document.invoiceId);
	return { document, invoicesHref: booksInvoicesPathOf(booksOrganisation.id), pdfHref, changeHref, redating, approval, carried, quoteSource };
};

export const actions: Actions = {
	redate: async ({ locals, params, request }) => {
		const { user, organisation } = await requireOrganisationModule(locals, params.organisationId, 'books');
		const form = await request.formData();
		return redateInvoiceFromForm(supabaseServiceClient(), organisation.id, params.invoiceId, form, user.id);
	},
	issueInvoice: pressing(moneyInPresses.issueInvoice),
	sendInvoice: pressing(moneyInPresses.sendInvoice),
	voidInvoice: pressing(moneyInPresses.voidInvoice),
	deleteInvoice: pressingThenListing(moneyInPresses.deleteInvoice, booksInvoicesPathOf),
	recordPayment: pressing(moneyInPresses.recordPayment),
	approveInvoice: pressing(approvalPresses.approveInvoice),
	sendInvoiceBack: pressing(approvalPresses.sendInvoiceBack)
};
