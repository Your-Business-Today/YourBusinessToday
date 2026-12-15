import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveDefectsHolding, madeUpDefectId } from '../madeUp/madeUpJbbArchiveDefects';
import type { PageAgreement } from './pageAgreement';

const defectsAddress = `/archive/jbb/projects/${alderRowId}/defects`;
const keptAsItWas = 'Each record is kept as it was, to be read and never changed.';

export const jbbArchiveDefectsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/defects',
	agreed: "A project's defects as the portal kept them: reference, location, description, the supplier it went to and when, raised and status.",
	visits: [
		{
			name: 'the defects',
			address: defectsAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveDefectsHolding,
			mustShow: ['Alder Row: Defects', 'DEF-0001', 'Made-up kitchen', 'Open', 'DEF-0002', 'Verified'],
			mustOffer: ['DEF-0001'],
			rowsAreOnlyRead: keptAsItWas
		}
	]
};

export const jbbArchiveDefectAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/defects/[defectId]',
	agreed: 'A defect as it was raised: its description, the supplier it went to, when it was sent, raised and resolved.',
	visits: [
		{
			name: 'one defect sent to its supplier',
			address: `${defectsAddress}/${madeUpDefectId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveDefectsHolding,
			mustShow: ['DEF-0001 · Alder Row', 'Made-up kitchen', 'Made-up cracked tile by the back door.', 'Made-up Tiling Ltd'],
			mustOffer: ['← Defects'],
			rowsAreOnlyRead: keptAsItWas
		}
	]
};
