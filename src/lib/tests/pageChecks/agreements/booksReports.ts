import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse, booksNotYetUsed } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

const address = madeUpBooksAddress;
const statementLinesAreRead =
	"A statement's lines are figures to read, as a profit and loss prints them; what changes them is posting to the ledger above.";

export const booksReportsAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books',
	agreed:
		'The books as statements for a period, with closing and finalising the months, and posting a journal, an accrual or a prepayment to the ledger.',
	visits: [
		{
			name: 'with books in use',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Reports', 'Post to the ledger', 'Net profit'],
			mustOffer: ['Post a journal', 'Accrue a cost not yet billed', 'Spread a cost paid up front', 'Close the books'],
			rowsAreOnlyRead: statementLinesAreRead
		},
		{
			name: 'with nothing posted yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksNotYetUsed,
			mustShow: ['Reports', 'Post to the ledger'],
			mustOffer: ['Post a journal'],
			rowsAreOnlyRead: statementLinesAreRead
		}
	]
};
