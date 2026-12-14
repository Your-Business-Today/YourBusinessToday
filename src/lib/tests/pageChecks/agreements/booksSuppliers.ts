import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { madeUpBrickworkTaxMonth, madeUpSubcontractorId } from '../madeUp/madeUpBooksCis';
import { booksInUse, booksNotYetUsed } from '../madeUp/madeUpBooksWorld';
import type { PageAgreement } from './pageAgreement';

export const booksSuppliersAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/suppliers',
	agreed: 'Everyone the organisation buys from, each with its group, its CIS status and verified day for a subcontractor, its bills and what is owed.',
	visits: [
		{
			name: 'a supplier and a subcontractor',
			address: `${madeUpBooksAddress}/suppliers`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Quay Street Lettings', 'Harbour Brickwork', 'Net, 20%, verified'],
			mustOffer: ['Add a supplier', 'Harbour Brickwork']
		},
		{
			name: 'no supplier yet',
			address: `${madeUpBooksAddress}/suppliers`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksNotYetUsed,
			mustShow: ['No supplier is on the register yet.'],
			mustOffer: ['Add a supplier']
		}
	]
};

export const booksSupplierAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]',
	agreed: 'One supplier: its bills and statements, its CIS status as HMRC gave it, its CIS statement for each tax month, and its group and email.',
	visits: [
		{
			name: 'a subcontractor paid net',
			address: `${madeUpBooksAddress}/suppliers/${madeUpSubcontractorId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Harbour Brickwork', 'CIS Net, 20%, verified', 'UTR 1234567890', 'CIS statements', '6 Nov 2026 to 5 Dec 2026'],
			mustOffer: ['Save CIS status', 'Save', '6 Nov 2026 to 5 Dec 2026']
		}
	]
};

export const booksCisStatementAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/books/suppliers/[supplierId=uuid]/cis/[taxMonth]',
	agreed: "A subcontractor's CIS payment and deduction statement for a tax month: each payment with its gross, materials, deduction and what was paid.",
	visits: [
		{
			name: 'a month with a payment',
			address: `${madeUpBooksAddress}/suppliers/${madeUpSubcontractorId}/cis/${madeUpBrickworkTaxMonth}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['CIS statement for Harbour Brickwork', '6 Nov 2026 to 5 Dec 2026', 'CIS deducted £160.00', 'paid to them £840.00'],
			mustOffer: ['20 Nov 2026']
		},
		{
			name: 'a month with no payment',
			address: `${madeUpBooksAddress}/suppliers/${madeUpSubcontractorId}/cis/2026-10`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksInUse,
			mustShow: ['No payment was made to this subcontractor in the tax month.'],
			mustOffer: ['Harbour Brickwork']
		}
	]
};
