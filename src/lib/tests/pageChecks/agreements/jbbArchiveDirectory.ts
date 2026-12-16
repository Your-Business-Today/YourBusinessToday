import { ashRoofingId, jbbArchiveDirectoryHolding } from '../madeUp/madeUpJbbArchiveDirectory';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { AgreedVisit, PageAgreement } from './pageAgreement';

const recordsAreOnlyRead = 'The firms and their contacts are as the portal kept them; nothing is added, edited, invited or sent from here.';
const directoryAddress = '/archive/jbb/directory';

const awaitingVisit = (address: string): AgreedVisit => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

export const jbbArchiveDirectoryAgreement: PageAgreement = {
	route: '/archive/jbb/directory',
	agreed:
		'The directory as the portal showed it: every company but the tender-only prospects, with its type, trades, primary contact, ' +
		'location and compliance standing, narrowed by words, type and compliance, and the clients and architects as its other groups.',
	visits: [
		{
			name: 'the companies',
			address: directoryAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveDirectoryHolding,
			mustShow: ['Made-up Ash Roofing', 'Made-up Elm Glazing', 'Supplier', 'Made-up Oak Groundworks', 'Expiring soon', 'Missing', '3 companies'],
			mustOffer: ['Filter', 'Compliance register']
		},
		{
			name: 'narrowed to the companies with nothing on file',
			address: `${directoryAddress}?compliance=missing`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveDirectoryHolding,
			mustShow: ['Made-up Elm Glazing', '1 of 3 companies'],
			mustOffer: ['Filter']
		},
		{
			name: 'the clients',
			address: `${directoryAddress}?group=clients`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveDirectoryHolding,
			mustShow: ['Made-up Birch Homes', 'Made-up Pat Birch', '2 clients'],
			mustOffer: ['Clients'],
			rowsAreOnlyRead: recordsAreOnlyRead
		},
		awaitingVisit(directoryAddress)
	]
};

export const jbbArchiveFirmAgreement: PageAgreement = {
	route: '/archive/jbb/directory/[firmId]',
	agreed: "One company as the portal showed it: its details, trades, other contacts, CIS verification and compliance documents with their earlier versions.",
	visits: [
		{
			name: 'a subcontractor with documents',
			address: `${directoryAddress}/${ashRoofingId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveDirectoryHolding,
			mustShow: ['Made-up Ash Roofing', '1 Made-up Lane', 'MU1 1AA', '30 days', 'Made-up Robin Slate', 'V0000000000', 'Public Liability Insurance', '£2.5m', 'Previous versions (1)'],
			mustOffer: ['← Subcontractors'],
			rowsAreOnlyRead: recordsAreOnlyRead
		}
	]
};

const partiesAgreement = (route: string, agreed: string, mustShow: string[]): PageAgreement => ({
	route,
	agreed,
	visits: [
		{ name: 'the kept parties', address: route, isSignedIn: true, isEmpty: false, madeUp: jbbArchiveDirectoryHolding, mustShow, mustOffer: [], rowsAreOnlyRead: recordsAreOnlyRead },
		awaitingVisit(route)
	]
});

export const jbbArchiveClientsAgreement = partiesAgreement(
	'/archive/jbb/clients',
	'The client accounts as the portal showed them, each with its primary contact and the contact book request documents went to.',
	['Made-up Birch Homes', 'Made-up Kim Birch', 'Finance', 'CC', 'Primary', 'Made-up Cedar Lettings']
);

export const jbbArchiveArchitectsAgreement = partiesAgreement(
	'/archive/jbb/architects',
	'The architect practices as the portal showed them, each with its contact and the contact book RFIs went to.',
	['Made-up Rowan Architects', 'Made-up Lee Rowan', 'lee@made-up.example', '1 architect']
);
