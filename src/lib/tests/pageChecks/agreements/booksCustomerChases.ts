import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { madeUpCustomerIds } from '../madeUp/madeUpBooksMoneyIn';
import { booksWithTriagedEmails } from '../madeUp/madeUpMailboxes';
import type { PageAgreement } from './pageAgreement';

export const booksCustomerChasesAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/aged-debts/[customerId=uuid]',
	agreed: "One customer's debts: its unpaid invoices, the chasers waiting to send, every chase kept, and the emails on it from the organisation's mailboxes: those triaged under it and those tagged to it, with a way to tag another filed email here.",
	visits: [
		{
			name: 'a customer with an invoice owed and an email triaged',
			address: `${madeUpBooksAddress}/aged-debts/${madeUpCustomerIds.elmRow}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksWithTriagedEmails,
			mustShow: ['Elm Row Property Care', 'Unpaid invoices', 'Remittance for invoice 2', 'Emails', 'Tag a filed email here'],
			mustOffer: ['Open in Gmail', 'Unfile']
		}
	]
};
