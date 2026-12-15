import { jbbArchiveAwaitingHolding, jbbArchiveHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const homeAddress = '/archive/jbb';

export const jbbArchiveHomeAgreement: PageAgreement = {
	route: '/archive/jbb',
	agreed:
		"The archive's home at its own address: the old portal's side bar with the screens it carries, what the archive holds " +
		'(when it was exported, whether it is complete, its tables and rows loaded), and the way to the projects and the raw tables.',
	visits: [
		{
			name: 'with a finished export',
			address: homeAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveHolding,
			mustShow: ['kept as it was', 'What the archive holds', '10 Dec 2026', 'Complete', '1,254 of 1,254'],
			mustOffer: ['Open the projects', 'Read the raw tables and files', 'Sign out']
		},
		{
			name: 'before the export has arrived',
			address: homeAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveAwaitingHolding,
			mustShow: ["The portal's export has not arrived yet"],
			mustOffer: ["Open the archive's project", 'Sign out']
		}
	]
};

export const jbbArchiveNotYetAgreement: PageAgreement = {
	route: '/archive/jbb/[...portalPath]',
	agreed: 'A screen of the old portal the archive does not draw yet says so, and offers the raw tables and the way home.',
	visits: [
		{
			name: 'a screen not rebuilt yet',
			address: `${homeAddress}/sales/inbox`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveHolding,
			mustShow: ['This page is not in the archive yet'],
			mustOffer: ['Read the raw tables', "Back to the archive's home"]
		}
	]
};
