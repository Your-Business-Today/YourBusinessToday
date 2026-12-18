import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { madeUpBrickworkTaxMonth } from '../madeUp/madeUpBooksCis';
import { booksInUse } from '../madeUp/madeUpBooksWorld';
import { describeTaxMonth } from '$lib/data/books/cis/taxMonths';
import type { PageAgreement } from './pageAgreement';

const brickworkMonth = describeTaxMonth(madeUpBrickworkTaxMonth);

export const booksCisReturnsAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/cis',
	agreed: "The CIS300 for each of the last twelve tax months, with who was paid, the CIS deducted and whether it is filed, and the contractor's own CIS references.",
	visits: [
		{
			name: 'a month with a subcontractor paid',
			address: `${madeUpBooksAddress}/cis`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['CIS returns', brickworkMonth, '£160.00', 'Your CIS references'],
			mustOffer: [brickworkMonth, 'Save references']
		}
	]
};

export const booksCisReturnAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/cis/[taxMonth]',
	agreed: 'One tax month’s CIS300: each subcontractor paid with its gross, materials and deduction, what is due to HMRC and by when, where it stands with HMRC once sent through its Transaction Engine, the press that sends it with its declarations and asks HMRC for its answer, and marking it filed.',
	visits: [
		{
			name: 'a month over, with a subcontractor paid',
			address: `${madeUpBooksAddress}/cis/${madeUpBrickworkTaxMonth}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: [`CIS300 for ${brickworkMonth}`, 'CIS due to HMRC: £160.00', 'Harbour Brickwork', 'Not yet marked filed'],
			mustOffer: ['Harbour Brickwork', 'Mark filed']
		},
		{
			name: 'a nil return',
			address: `${madeUpBooksAddress}/cis/2025-10`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksInUse,
			mustShow: ['A nil return', 'CIS due to HMRC: £0.00'],
			mustOffer: ['Mark filed']
		}
	]
};
