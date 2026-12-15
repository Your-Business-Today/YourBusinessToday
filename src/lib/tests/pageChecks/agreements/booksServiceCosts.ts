import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksWithServiceCosts, madeUpServiceCostMonth } from '../madeUp/madeUpBooksServiceCosts';
import { booksNotYetUsed } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

const registerAddress = `${madeUpBooksAddress}/service-costs?month=${madeUpServiceCostMonth}`;

export const booksServiceCostsAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/service-costs',
	agreed: "A month of the services register: each service's bills with the company that paid each and who should pay, and every one paid by the wrong company flagged.",
	visits: [
		{
			name: 'one service from the books and one paid by the wrong company',
			address: registerAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksWithServiceCosts,
			mustShow: ['Service costs', 'November 2026', 'Vercel', '£20.98', 'Twilio', '£41.20', 'Harbour Lettings', 'Paid by the wrong company'],
			mustOffer: ['Type in a bill', 'Set who should pay for Twilio']
		},
		{
			name: 'no bill this month',
			address: registerAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksNotYetUsed,
			mustShow: ['Service costs', 'No bill from any service in November 2026.'],
			mustOffer: ['Type in a bill', 'Set who should pay']
		}
	]
};
