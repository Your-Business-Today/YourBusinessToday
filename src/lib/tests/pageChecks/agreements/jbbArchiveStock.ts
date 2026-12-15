import { jbbArchiveStockHolding } from '../madeUp/madeUpJbbArchiveStock';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const recordsAreOnlyRead = 'The lines, items, codes and rates are as the portal kept them; nothing is added, edited, ordered or retired from here.';
const alderRow = '/archive/jbb/projects/mu-project-alder';

const stockVisit = (name: string, address: string, mustShow: string[]) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveStockHolding,
	mustShow,
	mustOffer: [],
	rowsAreOnlyRead: recordsAreOnlyRead
});

const awaitingVisit = (address: string) => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

export const jbbArchiveBoqAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/boq',
	agreed: "A job's bill of quantities as the portal showed it: each line's description, discipline, cost code, quantity, unit, rate, total, supplier and status, and the bill total.",
	visits: [stockVisit("the job's lines", `${alderRow}/boq`, ['Made-up facing brick', 'Structural', '12.5', '£40.00', '£500.00', 'Made-up Merchants', 'Ordered', 'Needed', 'Bill total (2 lines)', '£755.00'])]
};

export const jbbArchiveInventoryAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/inventory',
	agreed: "A job's inventory as the portal showed it, newest first: reference, product, details, location and the day it was added.",
	visits: [stockVisit("the job's kit", `${alderRow}/inventory`, ['INV-0002', 'Made-up scaffold tower', 'INV-0001', 'Made-up mixer', 'Made-up compound'])]
};

export const jbbArchiveCostCodesAgreement: PageAgreement = {
	route: '/archive/jbb/cost-codes',
	agreed: 'The cost code master as the portal showed it, in sort order, the retired codes shown only when asked for.',
	visits: [
		stockVisit('the active codes', '/archive/jbb/cost-codes', ['MU-BRK', 'Made-up brickwork', 'Active', 'Show retired']),
		stockVisit('with the retired codes', '/archive/jbb/cost-codes?retired=1', ['MU-OLD', 'Made-up retired code', 'Retired', 'Hide retired']),
		awaitingVisit('/archive/jbb/cost-codes')
	]
};

export const jbbArchiveRateLibraryAgreement: PageAgreement = {
	route: '/archive/jbb/rate-library',
	agreed: 'The rate library as the portal showed it, by trade then description, with how many rates were stale on the day the export was taken.',
	visits: [
		stockVisit('the rates', '/archive/jbb/rate-library', ['2 rates · 1 stale', 'Made-up masonry', 'Made-up brick laying', '£45', 'Made-up carpentry']),
		awaitingVisit('/archive/jbb/rate-library')
	]
};
