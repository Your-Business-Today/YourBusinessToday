import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { madeUpSubcontractorId } from '../madeUp/madeUpBooksCis';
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
	agreed: 'One supplier: its bills and statements, its CIS status as HMRC gave it, and its group and email.',
	visits: [
		{
			name: 'a subcontractor paid net',
			address: `${madeUpBooksAddress}/suppliers/${madeUpSubcontractorId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksInUse,
			mustShow: ['Harbour Brickwork', 'CIS Net, 20%, verified', 'UTR 1234567890'],
			mustOffer: ['Save CIS status', 'Save']
		}
	]
};
