import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { madeUpExpenseId } from '../madeUp/madeUpBooksMoneyOut';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import { madeUpUnpaidBrickworkId } from '../madeUp/madeUpBooksCis';
import type { PageAgreement } from './pageAgreement';

export const booksCostAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/costs/[expenseId=uuid]',
	agreed: 'One cost: what it was, the invoices it is mapped to, mapping it, CIS taken off it when it is from a subcontractor, and deleting it when it was recorded by mistake.',
	visits: [
		{
			name: 'not yet mapped',
			address: `${madeUpBooksAddress}/costs/${madeUpExpenseId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Quay Street Lettings: Office rent, one month', 'Recorded by mistake?'],
			mustOffer: ['Map the cost', 'Delete the cost']
		},
		{
			name: 'an unpaid bill from a subcontractor',
			address: `${madeUpBooksAddress}/costs/${madeUpUnpaidBrickworkId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Harbour Brickwork: Side return', 'CIS Net, 20%, verified'],
			mustOffer: ['Take CIS', 'Harbour Brickwork']
		}
	]
};
