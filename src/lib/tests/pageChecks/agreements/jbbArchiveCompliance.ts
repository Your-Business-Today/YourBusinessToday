import { jbbArchiveComplianceHolding } from '../madeUp/madeUpJbbArchiveCompliance';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const recordsAreOnlyRead = 'The documents and contacts are as the portal kept them; nothing is filed, edited or sent from here.';

const awaitingVisit = (address: string) => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

export const jbbArchiveComplianceAgreement: PageAgreement = {
	route: '/archive/jbb/directory/compliance',
	agreed:
		"The compliance register as the portal showed it: every company's current documents, worst first, with their expiry, " +
		'public liability cover and standing as at the export, and which companies were on site with cover lapsed or nothing on file.',
	visits: [
		{
			name: "the companies' documents",
			address: '/archive/jbb/directory/compliance',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveComplianceHolding,
			mustShow: [
				'Made-up Oak Groundworks',
				'On site · Alder Row',
				'Expired',
				'Expiring soon',
				'1 insured under £5m public liability',
				'Missing',
				'No documents on file',
				'1 on site with insurance lapsed'
			],
			mustOffer: [],
			rowsAreOnlyRead: recordsAreOnlyRead
		},
		awaitingVisit('/archive/jbb/directory/compliance')
	]
};

export const jbbArchiveEmergencyContactsAgreement: PageAgreement = {
	route: '/archive/jbb/emergency-contacts',
	agreed: "Each person's latest emergency contact as the portal showed it, and whether it came from their own link or the open form.",
	visits: [
		{
			name: "each person's latest contact",
			address: '/archive/jbb/emergency-contacts',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveComplianceHolding,
			mustShow: ['Made-up Sam Field', 'Robin Field · Sister', '07000 000001', 'Jo Brook · Partner', 'sent from the open form, not their own link'],
			mustOffer: [],
			rowsAreOnlyRead: recordsAreOnlyRead
		},
		awaitingVisit('/archive/jbb/emergency-contacts')
	]
};
