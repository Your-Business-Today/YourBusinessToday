import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveHsHolding, madeUpHsAuditId } from '../madeUp/madeUpJbbArchiveHs';
import type { PageAgreement } from './pageAgreement';

const hsAddress = `/archive/jbb/projects/${alderRowId}/hs`;
const keptAsItWas = 'Each record is kept as it was, to be read and never changed.';

export const jbbArchiveHsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/hs',
	agreed:
		"A project's H&S as the portal kept it: its site audits with score and rating, its corrective actions with owner, due date and thread, " +
		'and the rest of its register.',
	visits: [
		{
			name: 'the site audits',
			address: hsAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveHsHolding,
			mustShow: ['Alder Row: H&S', 'HSA-0001', '84%', 'Issued'],
			mustOffer: ['HSA-0001'],
			rowsAreOnlyRead: keptAsItWas
		},
		{
			name: 'the corrective actions',
			address: `${hsAddress}?view=actions`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveHsHolding,
			mustShow: ['Made-up fire plan to be updated', 'In progress', 'Made-up scaffold tag renewed', 'Closed'],
			mustOffer: [],
			rowsAreOnlyRead: keptAsItWas
		},
		{
			name: 'the rest of the register',
			address: `${hsAddress}?view=register`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveHsHolding,
			mustShow: ['Made-up trailing lead in the hall', 'Open'],
			mustOffer: [],
			rowsAreOnlyRead: keptAsItWas
		}
	]
};

export const jbbArchiveHsAuditAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/hs/audits/[hsAuditId]',
	agreed: 'A site audit as the officer issued it: its facts, its score and rating, and every item of the framework section by section.',
	visits: [
		{
			name: 'one issued audit',
			address: `${hsAddress}/audits/${madeUpHsAuditId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveHsHolding,
			mustShow: ['HSA-0001 · Routine audit', 'Made-up safety officer', '1. Documentation', 'Made-up fire plan displayed', 'Action'],
			mustOffer: ['← H&S'],
			rowsAreOnlyRead: keptAsItWas
		}
	]
};
