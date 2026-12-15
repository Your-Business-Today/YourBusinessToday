import { jbbArchiveWorkOrdersHolding } from '../madeUp/madeUpJbbArchiveWorkOrders';
import type { PageAgreement } from './pageAgreement';

const onlyRead = 'The orders are read from the export as the portal kept them; nothing is changed from here.';

export const jbbArchiveWorkOrdersAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/work-orders',
	agreed:
		"A project's Work Orders tab as the portal showed it: the issued orders' lines grouped by cost centre or by supplier, with what each " +
		'group committed, paid, has left and has still to invoice, each line opening its purchase order, and the drafts, the orders without a ' +
		'breakdown, the rejected and the cancelled kept apart.',
	visits: [
		{
			name: 'the orders by cost centre',
			address: '/archive/jbb/projects/mu-project-alder/work-orders',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveWorkOrdersHolding,
			mustShow: ['Made-up brickwork', 'Made-up roofing', 'Drafts awaiting approval', 'Made-up porch draft', 'Rejected', 'Cancelled', 'Made-up gutter clean'],
			mustOffer: [],
			rowsAreOnlyRead: onlyRead
		},
		{
			name: 'the orders by supplier',
			address: '/archive/jbb/projects/mu-project-alder/work-orders?by=supplier',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveWorkOrdersHolding,
			mustShow: ['Made-up Masonry'],
			mustOffer: [],
			rowsAreOnlyRead: onlyRead
		}
	]
};

export const jbbArchivePurchaseOrderAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/work-orders/[workOrderId]/po',
	agreed:
		"A work order's purchase order as the portal printed it: the supplier and the job, the scope and terms, the priced lines with what " +
		'has been paid on each, and who approved and who accepted it.',
	visits: [
		{
			name: 'a released order part paid',
			address: '/archive/jbb/projects/mu-project-alder/work-orders/mu-wo-order-1/po',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveWorkOrdersHolding,
			mustShow: ['MUB-2026-001-WO-0001', 'Made-up Masonry', 'Made-up wall courses', 'Remaining Balance', 'Dee Rector', 'Pat Mason'],
			mustOffer: [],
			rowsAreOnlyRead: onlyRead
		}
	]
};
