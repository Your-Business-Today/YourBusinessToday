import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse, booksNotYetUsed } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

const address = `${madeUpBooksAddress}/loans`;

export const booksLoansAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/loans',
	agreed: 'Every loan account, whom it is with and what is owed either way, and a way to open one.',
	visits: [
		{
			name: "with a director's loan",
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Loans', 'Loan accounts', 'Sam Carter', 'Director'],
			mustOffer: ['Open a loan account']
		},
		{
			name: 'with no loan account yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksNotYetUsed,
			mustShow: ['Loans'],
			mustOffer: ['Open a loan account']
		}
	]
};
