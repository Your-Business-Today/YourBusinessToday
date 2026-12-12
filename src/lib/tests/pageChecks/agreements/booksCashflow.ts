import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse, booksNotYetUsed } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

const address = `${madeUpBooksAddress}/cashflow`;
const forecastRowsAreRead =
	'The weeks and months of the forecast are figures to read; what changes them is a forecast item or a loan budget, each with its own presses.';

export const booksCashflowAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/cashflow',
	agreed:
		'The cash forecast week by week and month by month, the items it is made of, each kept in a cost centre, and the loan budgets with their lines, draws and spends.',
	visits: [
		{
			name: 'with a forecast item and a loan budget',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Cashflow', 'Twelve-month forecast', 'Office rent', 'Loan budget: Portal build'],
			mustOffer: ['Add a forecast item', 'Open a loan budget', 'Add a budget line', 'Record a draw', 'Record a spend'],
			rowsAreOnlyRead: forecastRowsAreRead
		},
		{
			name: 'with nothing forecast yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksNotYetUsed,
			mustShow: ['Cashflow', 'Twelve-month forecast'],
			mustOffer: ['Add a forecast item', 'Open a loan budget'],
			rowsAreOnlyRead: forecastRowsAreRead
		}
	]
};
