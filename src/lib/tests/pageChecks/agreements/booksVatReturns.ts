import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

export const booksVatReturnsAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/vat',
	agreed: "A period's nine VAT return boxes worked from the books, the press that marks it filed once it has ended, and every return marked filed.",
	visits: [
		{
			name: 'the last quarter that has ended, not yet filed',
			address: `${madeUpBooksAddress}/vat`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['VAT returns', 'The nine boxes', 'VAT due on sales and other outputs', 'Filed VAT returns'],
			mustOffer: ['Mark filed'],
			rowsAreOnlyRead: 'Each box is a figure HMRC asks for, to be read; what can be done with the return is the press to mark it filed beneath them.'
		}
	]
};
