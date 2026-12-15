import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { approvedVariationId, jbbArchiveVariationsHolding, quotingVariationId } from '../madeUp/madeUpJbbArchiveVariations';
import type { PageAgreement } from './pageAgreement';

const registerAddress = `/archive/jbb/projects/${alderRowId}/variations`;
const variationsAreRead = 'Each variation is a record kept as it was; opening one is the only thing done with it.';
const keptVariationIsRead = 'The variation is the record as the portal left it, to be read and never changed.';
const everyChip = ['All 3', 'Quoting 1', 'Issued 0', 'Awaiting AI 0', 'Approved 1', 'Rejected 1'];

const registerVisit = (name: string, address: string, chips: string[], mustShow: string[]) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveVariationsHolding,
	mustShow: ['Alder Row: variations', '1 open · 1 approved', '£1,240.50', ...mustShow],
	mustOffer: [...chips, 'Search'],
	rowsAreOnlyRead: variationsAreRead
});

const variationVisit = (name: string, variationId: string, mustShow: string[]) => ({
	name,
	address: `${registerAddress}/${variationId}`,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveVariationsHolding,
	mustShow,
	mustOffer: ['← Variations'],
	rowsAreOnlyRead: keptVariationIsRead
});

export const jbbArchiveVariationsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/variations',
	agreed:
		"A project's variations register as the portal kept it: ref, title, the request it came from, status, value, issued and " +
		'approved, split by stage and searchable by its text.',
	visits: [
		registerVisit('every variation', registerAddress, everyChip, ['V1', 'Made-up deeper kitchen lintel', 'Made-up roof light kerbs']),
		registerVisit('the approved variations', `${registerAddress}?status=2`, everyChip, ['Made-up deeper kitchen lintel']),
		registerVisit('a search', `${registerAddress}?search=roof`, ['All 1', 'Quoting 1', 'Approved 0'], ['Made-up roof light kerbs'])
	]
};

export const jbbArchiveVariationAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/variations/[variationOrderId]',
	agreed: 'One variation as the portal kept it: its document, its line items, its messages and its details.',
	visits: [
		variationVisit('an approved variation', approvedVariationId, [
			'Made-up deeper kitchen lintel',
			'On the Valuation Report as V1',
			'Made-up deeper steel lintel',
			'Made-up client agreed the deeper lintel.',
			'Made-Up Steel Ltd'
		]),
		variationVisit('a variation still quoting', quotingVariationId, [
			'Made-up roof light kerbs',
			'Written to the Valuation Report on approval',
			'Made-up roof light kerb',
			'£300.00'
		])
	]
};
