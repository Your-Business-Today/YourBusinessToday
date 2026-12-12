import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

export const booksNewInvoiceAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/invoices/new',
	agreed: 'A new invoice: its customer, dates and lines, drafted without posting anything.',
	visits: [
		{
			name: 'for a customer on the books',
			address: `${madeUpBooksAddress}/invoices/new`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Draft an invoice', 'It takes the next invoice number and posts nothing until it is issued.'],
			mustOffer: ['Draft the invoice', 'Add a line']
		}
	]
};

export const booksNewScheduleAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/invoices/new-schedule',
	agreed: 'A new billing schedule: its customer, how often it bills, which period each invoice covers, and its lines.',
	visits: [
		{
			name: 'for a customer on the books',
			address: `${madeUpBooksAddress}/invoices/new-schedule`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Set up a billing schedule', 'The customer is billed these lines again and again, from the first invoice date on.'],
			mustOffer: ['Add a line']
		}
	]
};
