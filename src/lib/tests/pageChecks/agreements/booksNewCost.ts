import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

export const booksNewCostAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/costs/new',
	agreed: 'A new cost from a supplier: who, when, how much, the VAT on the bill for a VAT registered organisation, and where it is coded.',
	visits: [
		{
			name: 'for a VAT registered organisation',
			address: `${madeUpBooksAddress}/costs/new`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Record a cost', 'VAT rate', 'VAT on the bill'],
			mustOffer: ['Record the cost']
		}
	]
};
