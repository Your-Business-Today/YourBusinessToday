import { jbbArchiveFinancialsHolding } from '../madeUp/madeUpJbbArchiveFinancials';
import type { PageAgreement } from './pageAgreement';

export const jbbArchiveFinancialsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/financials',
	agreed:
		"A project's Financials tab as the portal showed it: one line per cost centre with its sales, claim, target, orders, spend, " +
		'drawdown, overspend, forecast, profit and cost of sales, the total beneath, the labour still waiting on approval, and the reconciliation packages with what no package holds yet.',
	visits: [
		{
			name: "the project's cost centre lines",
			address: '/archive/jbb/projects/mu-project-alder/financials',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveFinancialsHolding,
			mustShow: ['Made-up brickwork', '£11,000', '£700', 'Locked', 'Pending labour', 'Show every cost centre (1 with nothing in them)', 'Made-up garden wall package'],
			mustOffer: [],
			rowsAreOnlyRead: 'The figures are worked from the export as the portal worked them; nothing is changed from here.'
		}
	]
};
