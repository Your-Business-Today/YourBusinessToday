import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveRequestsHolding } from '../madeUp/madeUpJbbArchiveRequests';
import { approvedVariationId, jbbArchiveVariationsHolding } from '../madeUp/madeUpJbbArchiveVariations';
import type { PageAgreement } from './pageAgreement';

const projectAddress = `/archive/jbb/projects/${alderRowId}`;

/** The portal's other addresses for screens the archive draws: each opens the same screen at the address a bookmark kept. */
export const jbbArchivePortalAddressAgreements: PageAgreement[] = [
	{
		route: '/archive/jbb/projects/[projectId]/requests/[kind]',
		agreed: 'Any request register address other than the general requests opens the RFI register, as the portal did for its old bookmarks.',
		visits: [
			{
				name: 'an old bookmark to every request',
				address: `${projectAddress}/requests/all`,
				isSignedIn: true,
				isEmpty: false,
				madeUp: jbbArchiveRequestsHolding,
				mustShow: ['Alder Row: requests', '3 RFIs · 1 overdue · 1 legacy request', 'RFI-001'],
				mustOffer: ['Active 1', 'Closed 2', 'All 3', 'Search'],
				rowsAreOnlyRead: 'Each request is a record kept as it was; opening one is the only thing done with it.'
			}
		]
	},
	{
		route: '/archive/jbb/projects/[projectId]/requests/variations',
		agreed: 'The variation book at the address the requests register gave it before variations had their own page.',
		visits: [
			{
				name: 'the variation book',
				address: `${projectAddress}/requests/variations`,
				isSignedIn: true,
				isEmpty: false,
				madeUp: jbbArchiveVariationsHolding,
				mustShow: ['Alder Row: variations', '1 open · 1 approved', 'V1', 'Made-up deeper kitchen lintel'],
				mustOffer: ['All 3', 'Quoting 1', 'Approved 1', 'Search'],
				rowsAreOnlyRead: 'Each variation is a record kept as it was; opening one is the only thing done with it.'
			}
		]
	},
	{
		route: '/archive/jbb/projects/[projectId]/voq/[variationOrderId]',
		agreed: "One variation at the portal's variation order address: its document, its line items, its messages and its details.",
		visits: [
			{
				name: 'an approved variation',
				address: `${projectAddress}/voq/${approvedVariationId}`,
				isSignedIn: true,
				isEmpty: false,
				madeUp: jbbArchiveVariationsHolding,
				mustShow: ['Made-up deeper kitchen lintel', 'On the Valuation Report as V1', 'Made-Up Steel Ltd'],
				mustOffer: ['← Variations'],
				rowsAreOnlyRead: 'The variation is the record as the portal left it, to be read and never changed.'
			}
		]
	}
];
