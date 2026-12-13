import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveLabourHolding } from '../madeUp/madeUpJbbArchiveLabour';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const labourIsRead = 'Each row is a record kept as the portal left it; nothing is approved, recoded, retired or taken off here.';

const labourVisit = (name: string, address: string, mustShow: string[]) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveLabourHolding,
	mustShow: ['Alder Row: labour', ...mustShow],
	mustOffer: ['‹ Prev', 'Next ›'],
	rowsAreOnlyRead: labourIsRead
});

export const jbbArchiveWorkersAgreement: PageAgreement = {
	route: '/archive/jbb/labour/workers',
	agreed: 'The workers registry as the portal kept it: each worker, their portal email, the company they came through, their rates and whether active.',
	visits: [
		{
			name: 'every worker',
			address: '/archive/jbb/labour/workers',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveLabourHolding,
			mustShow: ['Workers', '3 workers', 'Made-up Morgan Lee', '18.50', 'Active', 'Inactive', 'Retired'],
			mustOffer: [],
			rowsAreOnlyRead: labourIsRead
		},
		{
			name: 'before the export has arrived',
			address: '/archive/jbb/labour/workers',
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveAwaitingHolding,
			mustShow: ["The portal's export has not arrived yet"],
			mustOffer: ["Back to the archive's home"]
		}
	]
};

export const jbbArchiveProjectLabourAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/labour',
	agreed:
		"A project's Labour tab as the portal kept it, a week at a time: the week's timesheets with their day, cost code, hours, cost and status, " +
		"the workers on the site's list, and its site register.",
	visits: [
		labourVisit("the newest week's labour", `/archive/jbb/projects/${alderRowId}/labour`, [
			'w/c 16/11/2026',
			'Mon 16 Nov',
			'148.00',
			'Approved',
			'Late',
			'Rejected',
			'uncoded',
			'Taken off',
			'07:30',
			'no sign-out'
		]),
		labourVisit('an earlier week', `/archive/jbb/projects/${alderRowId}/labour?week=2026-11-10`, ['w/c 09/11/2026', 'Tue 10 Nov'])
	]
};
