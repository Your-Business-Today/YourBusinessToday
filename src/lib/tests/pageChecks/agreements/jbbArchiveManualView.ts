import { awaitingVisit, keptAsApproved, manualAddress } from './jbbArchiveManual';
import { jbbArchiveManualHolding } from '../madeUp/madeUpJbbArchiveManual';
import type { PageAgreement } from './pageAgreement';

export const jbbArchiveManualViewAgreement: PageAgreement = {
	route: '/archive/jbb/manual/view/[view]',
	agreed:
		'The site manual as one role read it: the approved text of every module published to that view, family by family, as at the export, ' +
		'with how many read each.',
	visits: [
		{
			name: "the site manager's view",
			address: `${manualAddress}/view/SiteManager`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveManualHolding,
			mustShow: [
				'Site Manager view',
				'2 approved modules',
				'Made-up governance text.',
				'Made-up routine as the site reads it.',
				'Read by 1'
			],
			mustOffer: ['Office master'],
			rowsAreOnlyRead: keptAsApproved
		},
		{
			name: "the H&S officer's view",
			address: `${manualAddress}/view/HealthAndSafetyOfficer`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveManualHolding,
			mustShow: ['H&S Officer view', '1 approved modules', 'Made-up how the manual works'],
			mustOffer: ['Office master'],
			rowsAreOnlyRead: keptAsApproved
		},
		awaitingVisit(`${manualAddress}/view/SiteManager`)
	]
};
