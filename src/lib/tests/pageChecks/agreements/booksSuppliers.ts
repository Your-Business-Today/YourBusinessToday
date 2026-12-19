import { madeUpBooksAddress } from '../madeUp/madeUpBooks';
import { madeUpBrickworkPaidOn, madeUpBrickworkTaxMonth, madeUpSubcontractorId } from '../madeUp/madeUpBooksCis';
import { describeTaxMonth } from '$lib/data/books/cis/taxMonths';
import { formatBritishDate } from '$lib/data/britishDate';

const brickworkMonth = describeTaxMonth(madeUpBrickworkTaxMonth);
import { booksInUse, booksNotYetUsed } from '../madeUp/madeUpBooksWorld';
import { booksWithTriagedEmails } from '../madeUp/madeUpMailboxes';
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
	agreed: "One supplier: its bills and statements, its CIS status as HMRC gave it, where its verification with HMRC stands, its CIS statement for each tax month, its group and email, and the emails on it from the organisation's mailboxes: those triaged under it and those tagged to it, each with a press to take it off, and a way to tag another filed email here.",
	visits: [
		{
			name: 'a subcontractor paid net',
			address: `${madeUpBooksAddress}/suppliers/${madeUpSubcontractorId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: booksWithTriagedEmails,
			mustShow: ['Harbour Brickwork', 'CIS Net, 20%, verified', 'UTR 1234567890', 'CIS statements', brickworkMonth, 'Brickwork valuation', 'Garden wall quote accepted', 'Tagged here', 'Tag a filed email here'],
			mustOffer: ['Save CIS status', 'Save', brickworkMonth, 'Open in Gmail', 'Unfile', 'Take off tag']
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
			mustShow: ['CIS statement for Harbour Brickwork', brickworkMonth, 'CIS deducted £160.00', 'paid to them £840.00'],
			mustOffer: [formatBritishDate(madeUpBrickworkPaidOn)]
		},
		{
			name: 'a month with no payment',
			address: `${madeUpBooksAddress}/suppliers/${madeUpSubcontractorId}/cis/2025-10`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: booksInUse,
			mustShow: ['No payment was made to this subcontractor in the tax month.'],
			mustOffer: ['Harbour Brickwork']
		}
	]
};
