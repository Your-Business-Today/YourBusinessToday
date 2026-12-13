import { alderRowId, jbbArchiveProjectsHolding } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const projectsAddress = '/archive/jbb/projects';
const settingsAddress = `${projectsAddress}/${alderRowId}/settings`;
const projectsAreRead = 'Each project is a record kept as it was; opening one is the only thing done with it.';
const keptRowsAreRead = 'The kept rows are the record as the portal left it, to be read and never changed.';

export const jbbArchiveProjectsAgreement: PageAgreement = {
	route: '/archive/jbb/projects',
	agreed:
		"The portal's Projects list as it stood at the export: reference, name, client, entity, stage and the next valuation in the " +
		"portal's work order, with the completed projects shown only when asked for.",
	visits: [
		{
			name: 'the live projects',
			address: projectsAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveProjectsHolding,
			mustShow: ['2 active.', 'Alder Row', 'Live Delivery', '2 Dec 2026', 'Overdue', 'Birch Lane', 'Not set'],
			mustOffer: ['Show completed'],
			rowsAreOnlyRead: projectsAreRead
		},
		{
			name: 'with the completed projects',
			address: `${projectsAddress}?completed=shown`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveProjectsHolding,
			mustShow: ['Cedar Court', 'Completed'],
			mustOffer: ['Hide completed'],
			rowsAreOnlyRead: projectsAreRead
		},
		{
			name: 'before the export has arrived',
			address: projectsAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveAwaitingHolding,
			mustShow: ["The portal's export has not arrived yet"],
			mustOffer: ["Back to the archive's home"]
		}
	]
};

const settingsVisit = (pane: string, mustShow: string[]) => ({
	name: `the ${pane} pane`,
	address: `${settingsAddress}?pane=${pane}`,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveProjectsHolding,
	mustShow: ['Alder Row: project settings', ...mustShow],
	mustOffer: ['Details', 'Contract', 'Correspondence'],
	rowsAreOnlyRead: keptRowsAreRead
});

export const jbbArchiveProjectSettingsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/settings',
	agreed:
		"A project's settings as the portal kept them, a pane at a time: its details, its deposits, retention and valuation, its " +
		'contract with its amendments, and who it corresponded with.',
	visits: [
		settingsVisit('details', ['Jewel Bespoke Build', 'pm@made-up.example', '1 Alder Row, Madeton, MU1 1AA', 'Created 12 Jan 2026']),
		settingsVisit('retention', ['Every 4 weeks', 'Overdue', 'Retention percent', 'Defects period months']),
		settingsVisit('contract', ['Made-up Minor Works', 'Revised start date', '1 Feb 2026']),
		settingsVisit('correspondence', ['Corresponds with the client.', 'Robin Ash', 'Architect', 'CC'])
	]
};
