import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import { madeUpInvoiceIds } from './madeUpBooksMoneyIn';
import { booksInUse } from './madeUpBooksWorld';
import { quotedCompanyId } from './madeUpQuotes';
import { madeUpOrganisationId } from './madeUpStaffMember';

/** The Books in use, with the owed invoice raised from version 2 of Elm Row's accepted quote. */
export function invoiceFromQuote(): MadeUpData {
	const invoicing = {
		id: '76767676-7676-4676-8676-000000000001',
		lead_quote_id: '73737373-7373-4373-8373-000000000002',
		organisation_id: madeUpOrganisationId,
		invoice_id: madeUpInvoiceIds.owed,
		lead_quotes: { version: 2, clients: { id: quotedCompanyId, name: 'Elm Row Property Care' } }
	};
	return madeUpTogether(booksInUse(), { tables: { lead_quote_invoicings: [invoicing] } });
}
