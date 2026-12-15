import { jbbArchiveCashflowHolding } from '../madeUp/madeUpJbbArchiveCashflow';
import type { PageAgreement } from './pageAgreement';

export const jbbArchiveProjectCashflowAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/cashflow',
	agreed:
		"A project's Cashflow tab as the portal showed it: the project claim against the cash allocated, what is left to claim, the drawdowns, " +
		'uninvoiced work orders and unpaid purchase invoices going out, the two retention releases coming back, the practical and project completion ' +
		'cashflows, the overspends available to buy back, the unapproved variations kept apart, and where each figure comes from.',
	visits: [
		{
			name: "the project's cashflow statement",
			address: '/archive/jbb/projects/mu-project-alder/cashflow',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveCashflowHolding,
			mustShow: [
				'Project claim',
				'received from the client',
				'Unpaid Xero purchase invoices',
				'Retention release 1',
				'Practical completion cashflow',
				'Project completion cashflow',
				'Made-up porch canopy',
				'Where these figures come from'
			],
			mustOffer: [],
			rowsAreOnlyRead: 'The figures are worked from the export as the portal worked them; nothing is changed from here.'
		}
	]
};
