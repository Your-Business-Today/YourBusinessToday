import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveRequestsHolding, overdueRfiId } from '../madeUp/madeUpJbbArchiveRequests';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const registerAddress = `/archive/jbb/projects/${alderRowId}/requests`;
const requestsAreRead = 'Each request is a record kept as it was; opening one is the only thing done with it.';
const keptRequestIsRead = 'The request is the record as the portal left it, to be read and never changed.';

const registerVisit = (name: string, address: string, viewTabs: string[], mustShow: string[]) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveRequestsHolding,
	mustShow: ['Alder Row: requests', '3 RFIs · 1 overdue · 1 legacy request', ...mustShow],
	mustOffer: [...viewTabs, 'Search'],
	rowsAreOnlyRead: requestsAreRead
});

export const jbbArchiveRfiRegisterAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/requests',
	agreed:
		"A project's RFI register as the portal kept it: reference, title, status, issued, days outstanding and the variation and " +
		'critical path marks, split into active, closed and all, searchable by its text.',
	visits: [
		registerVisit('the active RFIs', registerAddress, ['Active 1', 'Closed 2', 'All 3'], ['RFI-001', 'Lintel size over the made-up kitchen opening', 'Open / Awaiting response']),
		registerVisit('the closed RFIs', `${registerAddress}?status=closed`, ['Active 1', 'Closed 2', 'All 3'], ['RFI-002', 'Made-up roof tile colour', 'Closed']),
		registerVisit('a search', `${registerAddress}?status=all&search=tile`, ['Active 0', 'Closed 1', 'All 1'], ['Made-up roof tile colour'])
	]
};

export const jbbArchiveGeneralRegisterAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/requests/general',
	agreed: "A project's requests kept from before RFIs, read in the same register as the RFIs.",
	visits: [registerVisit('the general requests', `${registerAddress}/general`, ['Active 1', 'Closed 0', 'All 1'], ['REQ-0004', 'Made-up skip permit'])]
};

export const jbbArchiveRequestAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/requests/view/[requestId]',
	agreed: "One request as the portal kept it: its details, its official form, the response and the messages and files on it.",
	visits: [
		{
			name: 'an overdue RFI',
			address: `${registerAddress}/view/${overdueRfiId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveRequestsHolding,
			mustShow: [
				'Lintel size over the made-up kitchen opening',
				'Critical path',
				'Is the made-up steel lintel 203 deep?',
				'Looking at the made-up lintel this week.',
				'made-up-lintel.pdf'
			],
			mustOffer: ['← Request register'],
			rowsAreOnlyRead: keptRequestIsRead
		}
	]
};

export const jbbArchiveRfisAgreement: PageAgreement = {
	route: '/archive/jbb/rfis',
	agreed: "Every RFI the portal kept across its projects, as its cross-project RFI page listed them.",
	visits: [
		{
			name: 'every RFI',
			address: '/archive/jbb/rfis',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveRequestsHolding,
			mustShow: ['RFIs', 'across 1 project', 'RFI-001', 'Alder Row'],
			mustOffer: [],
			rowsAreOnlyRead: requestsAreRead
		},
		{
			name: 'before the export has arrived',
			address: '/archive/jbb/rfis',
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveAwaitingHolding,
			mustShow: ["The portal's export has not arrived yet"],
			mustOffer: ["Back to the archive's home"]
		}
	]
};
