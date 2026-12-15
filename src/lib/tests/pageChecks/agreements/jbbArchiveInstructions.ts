import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveInstructionsHolding } from '../madeUp/madeUpJbbArchiveInstructions';
import type { PageAgreement } from './pageAgreement';

const projectAddress = `/archive/jbb/projects/${alderRowId}`;

export const jbbArchiveArchitectInstructionsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/architect-instructions',
	agreed:
		"A project's Architect's Instructions as the portal kept them: ref, title, instructed, issued by, the variations each covers " +
		'and its document.',
	visits: [
		{
			name: 'every instruction',
			address: `${projectAddress}/architect-instructions`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveInstructionsHolding,
			mustShow: [
				"Alder Row: Architect's Instructions",
				'MU-AI-07',
				'Made-up lintel instruction',
				'V1',
				'Made-up rainwater pipe instruction',
				'Not linked',
				'Awaited'
			],
			mustOffer: ['V1'],
			rowsAreOnlyRead: 'Each instruction is a record kept as it was; following its variation is the only thing done with it.'
		}
	]
};

export const jbbArchiveSiteInstructionsAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/site-instructions',
	agreed: "A project's site instructions as the portal kept them: ref, title, instruction, location and when raised.",
	visits: [
		{
			name: 'every site instruction',
			address: `${projectAddress}/site-instructions`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveInstructionsHolding,
			mustShow: ['Alder Row: Site Instructions', 'SI-0002', 'Made-up raise the cill', 'Verbal — confirm in writing', 'SI-0001', 'Made-up move the skip'],
			mustOffer: [],
			rowsAreOnlyRead: 'Each site instruction is a record kept as it was, to be read and never changed.'
		}
	]
};
