import { madeUpQuotesAddress, quotedCompanyId, quotesKept, unquotedCompanyId } from '../madeUp/madeUpQuotes';
import { quoteAccepted, quoteDeclined, quoteInvoiced } from '../madeUp/madeUpQuoteSendings';
import type { PageAgreement } from './pageAgreement';

export const salesQuotesAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/sales/quotes',
	agreed: "Every company on the organisation's register, with its latest quote or that it has none, where it stands with the customer, and the way to open or write it.",
	visits: [
		{
			name: 'with one company quoted and one not',
			address: madeUpQuotesAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quotesKept,
			mustShow: ['Quotes', 'Elm Row Property Care', 'Version 2: Portal set-up and support', 'Draft', 'No quote yet'],
			mustOffer: ['Open', 'Write one']
		},
		{
			name: 'with the quoted company accepting',
			address: madeUpQuotesAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quoteAccepted,
			mustShow: ['Elm Row Property Care', 'Accepted'],
			mustOffer: ['Open']
		}
	]
};

export const salesQuoteAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/sales/quotes/[clientId=uuid]',
	agreed: "One company's quote in the seller's name: where it stands with the customer, the way to send it for acceptance and, once accepted, its invoice and schedules, its lines and fees with their VAT, its totals before and with VAT, its terms, every version, and its PDF.",
	visits: [
		{
			name: 'quoted, in its second version',
			address: `${madeUpQuotesAddress}/${quotedCompanyId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quotesKept,
			mustShow: ['Harbour Lane Consulting Ltd', 'Portal set-up and support', '2 × £300.00 less 10%: £540.00 a month, plus VAT at 20%', 'Priced before it starts', 'Each month', 'With the customer', 'Not sent yet.'],
			mustOffer: ['Download PDF', 'Write a new version', 'Send for acceptance'],
			rowsAreOnlyRead: 'A filed version is never changed: its lines are read, and a change is a new version from Write a new version.'
		},
		{
			name: 'accepted by the customer',
			address: `${madeUpQuotesAddress}/${quotedCompanyId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quoteAccepted,
			mustShow: ['Accepted', 'Accepted: signed by Jane Doe <jane@elmrow.example> on 4 Dec 2026.'],
			mustOffer: ['Open the sent copy and its signing', 'Write a new version', 'Raise the invoice'],
			rowsAreOnlyRead: 'A version the customer has signed is never changed: its lines are read.'
		},
		{
			name: 'accepted and invoiced',
			address: `${madeUpQuotesAddress}/${quotedCompanyId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quoteInvoiced,
			mustShow: ['Billing', 'raised from this version', 'Billed by hand as they come: Training day.'],
			mustOffer: ['Invoice 1042', 'Portal set-up and support (v2, monthly)'],
			rowsAreOnlyRead: 'A version the customer has signed is never changed: its lines are read.'
		},
		{
			name: 'declined by the customer, with their reason',
			address: `${madeUpQuotesAddress}/${quotedCompanyId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quoteDeclined,
			mustShow: ['Declined', 'We will start in the spring instead.'],
			mustOffer: ['Write a new version'],
			rowsAreOnlyRead: 'A declined version is never changed: its lines are read, and a change is a new version from Write a new version.'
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
