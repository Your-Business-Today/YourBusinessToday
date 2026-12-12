import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse, booksNotYetUsed } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

const address = `${madeUpBooksAddress}/invoices`;

export const booksInvoicesAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/invoices',
	agreed:
		"Every invoice by its status, the customers and the billing schedules, with drafting an invoice, adding a customer, setting up a schedule and raising today's schedules.",
	visits: [
		{
			name: 'with invoices drafted, owed and paid',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Invoices', 'Elm Row Property Care'],
			mustOffer: ['Draft an invoice', 'Add a customer', 'Set up a schedule', "Raise today's schedules"]
		},
		{
			name: 'with no invoice yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksNotYetUsed,
			mustShow: ['Invoices'],
			mustOffer: ['Draft an invoice', 'Add a customer']
		}
	]
};
