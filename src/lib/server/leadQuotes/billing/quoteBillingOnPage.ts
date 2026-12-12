import type { QuoteBillingOnPage } from '$lib/data/quotes/quoteInvoicing';
import { getSwitchedOnModules } from '$lib/server/organisations/getSwitchedOnModules';
import type { QuotePlace } from '../quotePages';
import { findQuoteChoices } from '../quoteChoices';
import { findQuoteInvoicing } from './quoteInvoicingRecords';

const booksModule = 'books';

/** The billing of the version shown, read for its page. */
export async function readQuoteBillingOnPage(place: QuotePlace, leadQuoteId: string): Promise<QuoteBillingOnPage> {
	const { service, organisationId } = place;
	const [invoicing, modules, choices] = await Promise.all([
		findQuoteInvoicing(service, leadQuoteId),
		getSwitchedOnModules(service, organisationId),
		findQuoteChoices(service, organisationId)
	]);
	return { invoicing, isBooksOn: modules.includes(booksModule), incomeAccounts: choices.incomeAccounts };
}
