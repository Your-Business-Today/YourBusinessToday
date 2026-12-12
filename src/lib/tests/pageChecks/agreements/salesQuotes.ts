import { madeUpQuotesAddress, quotedCompanyId, quotesKept, unquotedCompanyId } from '../madeUp/madeUpQuotes';
import type { PageAgreement } from './pageAgreement';

export const salesQuotesAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/sales/quotes',
	agreed: "Every company on the organisation's register, with its latest quote or that it has none, and the way to open or write it.",
	visits: [
		{
			name: 'with one company quoted and one not',
			address: madeUpQuotesAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quotesKept,
			mustShow: ['Quotes', 'Elm Row Property Care', 'Version 2: Portal set-up and support', 'No quote yet'],
			mustOffer: ['Open', 'Write one']
		}
	]
};

export const salesQuoteAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/sales/quotes/[clientId=uuid]',
	agreed: "One company's quote in the seller's name: its lines and fees with their VAT, its totals before and with VAT, its terms, every version, and its PDF.",
	visits: [
		{
			name: 'quoted, in its second version',
			address: `${madeUpQuotesAddress}/${quotedCompanyId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quotesKept,
			mustShow: ['Harbour Lane Consulting Ltd', 'Portal set-up and support', '2 × £300.00 less 10%: £540.00 a month, plus VAT at 20%', 'Priced before it starts', 'Each month'],
			mustOffer: ['Download PDF', 'Write a new version'],
			rowsAreOnlyRead: 'A filed version is never changed: its lines are read, and a change is a new version from Write a new version.'
		},
		{
			name: 'not quoted yet',
			address: `${madeUpQuotesAddress}/${unquotedCompanyId}`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: quotesKept,
			mustShow: ['No quote has been filed for Alder & Finch Joinery yet.'],
			mustOffer: ['Write the quote']
		}
	]
};

export const salesNewQuoteAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/sales/quotes/[clientId=uuid]/new',
	agreed: "The next version of a company's quote: its title, dates and introduction, its priced lines carried forward from the last, and its terms.",
	visits: [
		{
			name: 'carrying the last version forward',
			address: `${madeUpQuotesAddress}/${quotedCompanyId}/new`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quotesKept,
			mustShow: ['Version 3 of the quote for Elm Row Property Care', 'Line 3'],
			mustOffer: ['File this version', 'Add a line']
		}
	]
};

export const leadQuoteTabAgreement: PageAgreement = {
	route: '/[register=salesRegister]/[clientId]/quote',
	agreed: "Our own quote for a company on YBT's register, as the company's Quote tab shows it: its lines and fees with their VAT, its totals and its terms.",
	visits: [
		{
			name: 'quoted, in its second version',
			address: `/clients/${quotedCompanyId}/quote`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quotesKept,
			mustShow: ['Portal set-up and support', '2 × £300.00 less 10%: £540.00 a month, plus VAT at 20%', 'Each month'],
			mustOffer: ['Print'],
			rowsAreOnlyRead: 'A filed version is never changed: its lines are read, and a change is a new version filed on the Quotes page.'
		}
	]
};
