import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { madeUpCustomerIds } from '../madeUp/madeUpBooksMoneyIn';
import { booksInUseWithTriagedEmails } from '../madeUp/madeUpMailboxes';
import type { PageAgreement } from './pageAgreement';

export const booksCustomerChasesAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/aged-debts/[customerId=uuid]',
	agreed: "One customer's debts: its unpaid invoices, the chasers waiting to send, every chase kept, and the emails triaged under it from the organisation's mailboxes.",
	visits: [
		{
			name: 'a customer with an invoice owed and an email triaged',
			address: `${madeUpBooksAddress}/aged-debts/${madeUpCustomerIds.elmRow}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUseWithTriagedEmails,
			mustShow: ['Elm Row Property Care', 'Unpaid invoices', 'Remittance for invoice 2', 'Emails'],
			mustOffer: ['Open in Gmail', 'Unfile']
		}
	]
};
