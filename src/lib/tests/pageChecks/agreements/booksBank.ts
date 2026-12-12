import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse, booksNotYetUsed } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

const address = `${madeUpBooksAddress}/bank`;

export const booksBankAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/bank',
	agreed:
		'The bank statement line by line, each matched or still to match, a way to bring a statement in, and the rules that match lines by themselves.',
	visits: [
		{
			name: 'with a line to match and a rule',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Bank', 'Quay Street Lettings', 'Bank rules'],
			mustOffer: ['Bring in a statement', 'Match', 'Take out', 'Set a rule', 'Take the rule out']
		},
		{
			name: 'with no statement yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksNotYetUsed,
			mustShow: ['Bank', 'Bank rules'],
			mustOffer: ['Bring in a statement', 'Set a rule']
		}
	]
};
