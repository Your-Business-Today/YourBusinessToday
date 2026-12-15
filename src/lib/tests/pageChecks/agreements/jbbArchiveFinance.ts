import { jbbArchiveReconciliationHolding } from '../madeUp/madeUpJbbArchiveReconciliationMoves';
import type { PageAgreement } from './pageAgreement';

export const jbbArchiveReconciliationAuditAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/reconciliation-audit',
	agreed:
		"A project's Reconciliation Audit as the portal showed it: every cost centre move on its valuation report, newest first, " +
		'with when it was made, who moved it, the line and the move.',
	visits: [
		{
			name: "the project's cost centre moves",
			address: '/archive/jbb/projects/mu-project-alder/reconciliation-audit',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveReconciliationHolding,
			mustShow: ['Made-up rooflight moved from Roofing to Glazing', 'MU-LINE-0001', 'made-up.surveyor@example.test', '2 recorded'],
			mustOffer: [],
			rowsAreOnlyRead: 'The moves are as the portal recorded them; nothing is recoded from here.'
		}
	]
};
