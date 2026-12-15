import { jbbArchiveBidPackagesHolding } from '../madeUp/madeUpJbbArchiveBidPackages';
import type { PageAgreement } from './pageAgreement';

const onlyRead = 'The bid packages are read from the export as the portal kept them; nothing is changed from here.';

export const jbbArchiveBidPackagesAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/bid-package-invites',
	agreed:
		"A project's Bid Package Invites tab as the portal showed it: each package with its trade, status and when it was created, the firms " +
		'approached on it, the closed packages last, and each package opening its own page.',
	visits: [
		{
			name: 'the packages on a project',
			address: '/archive/jbb/projects/mu-project-alder/bid-package-invites',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveBidPackagesHolding,
			mustShow: ['Made-up roof tiling', 'Made-up guttering', 'Made-up Tilers, Made-up Roof Co'],
			mustOffer: [],
			rowsAreOnlyRead: onlyRead
		}
	]
};

export const jbbArchiveBidPackageAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/bid-package-invites/[bidPackageId]',
	agreed:
		"One bid package as the portal showed it: its specification summary, its line items grouped by trade with what covers each, the firms " +
		'invited to tender with their status and latest approach, and every approach sent.',
	visits: [
		{
			name: 'a package out to tender',
			address: '/archive/jbb/projects/mu-project-alder/bid-package-invites/mu-bp-package-1',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveBidPackagesHolding,
			mustShow: ['Made-up clay tiles', 'Made-up tile the main roof', 'No cost code', 'Made-up Tilers', 'Not in directory', 'Full invitation to tender', 'Made-up invitation to tender'],
			mustOffer: [],
			rowsAreOnlyRead: onlyRead
		}
	]
};
