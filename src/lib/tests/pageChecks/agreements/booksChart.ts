import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse, booksNotYetUsed } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

const address = `${madeUpBooksAddress}/chart`;

export const booksChartAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/chart',
	agreed:
		'The books settings an invoice prints, every ledger account with renaming and archiving, and every cost centre with its project and archiving.',
	visits: [
		{
			name: 'with accounts and cost centres',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Chart and settings', 'Books settings', 'Chart of accounts', 'Software', 'Harbour Lane Portal'],
			mustOffer: ['Save the settings', 'Add an account', 'Rename', 'Archive', 'Bring back', 'Add a cost centre', 'Keep']
		},
		{
			name: 'with an empty chart',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksNotYetUsed,
			mustShow: ['Chart and settings', 'The chart holds no accounts yet.', 'No cost centre yet.'],
			mustOffer: ['Add an account', 'Add a cost centre']
		}
	]
};
