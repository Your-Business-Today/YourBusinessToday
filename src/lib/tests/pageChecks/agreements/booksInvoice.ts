import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { madeUpInvoiceIds } from '../madeUp/madeUpBooksMoneyIn';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

const invoiceAddress = (invoiceId: string) => `${madeUpBooksAddress}/invoices/${invoiceId}`;
const linesAreRead =
	'The lines are the invoice as it prints; a draft is changed as a whole with Change the draft, and an issued invoice is not changed.';

export const booksInvoiceAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/invoices/[invoiceId]',
	agreed: 'One invoice as it prints, with what can be done to it next: a draft changed, issued or deleted; an issued one sent, paid or made void.',
	visits: [
		{
			name: 'issued and owed',
			address: invoiceAddress(madeUpInvoiceIds.owed),
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Billed to', 'Elm Row Property Care', 'Money in', 'VAT', '£200.00', 'Total including VAT £1,200.00'],
			mustOffer: ['Email it with its PDF', 'Record the payment', 'Void it', 'Download PDF'],
			rowsAreOnlyRead: linesAreRead
		}
	]
};

export const booksDraftChangeAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/invoices/[invoiceId]/change',
	agreed: "A draft invoice's customer, dates, reference, notes and lines, ready to change and save.",
	visits: [
		{
			name: 'of a draft',
			address: `${invoiceAddress(madeUpInvoiceIds.draft)}/change`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Change the draft', 'Its lines are replaced by the lines below; nothing is posted until it is issued.', 'No VAT'],
			mustOffer: ['Save the draft', 'Add a line']
		}
	]
};
