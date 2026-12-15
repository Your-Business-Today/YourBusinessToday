import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveBuildingControlHolding, madeUpInspectionId } from '../madeUp/madeUpJbbArchiveBuildingControl';
import type { PageAgreement } from './pageAgreement';

const buildingControlAddress = `/archive/jbb/projects/${alderRowId}/building-control`;
const keptAsItWas = 'Each record is kept as it was, to be read and never changed.';

export const jbbArchiveBuildingControlAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/building-control',
	agreed: "A project's building control as the portal kept it: the case with its body, status and dates, the documents on the case, and every inspection stage.",
	visits: [
		{
			name: 'the case and its stages',
			address: buildingControlAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveBuildingControlHolding,
			mustShow: ['Alder Row: Building Control', 'Made-up Building Control Partnership', 'In force', 'made-up-notice.pdf', 'BCI-0001', 'Made-up foundations', 'Passed'],
			mustOffer: ['BCI-0001'],
			rowsAreOnlyRead: keptAsItWas
		}
	]
};

export const jbbArchiveInspectionAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/building-control/inspections/[inspectionId]',
	agreed: 'An inspection stage as it was recorded: its dates, inspector and outcome, its photographs and its documents.',
	visits: [
		{
			name: 'one inspected stage',
			address: `${buildingControlAddress}/inspections/${madeUpInspectionId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveBuildingControlHolding,
			mustShow: ['Made-up foundations', 'BCI-0001 · Alder Row', 'Made-up passed with no actions.', 'made-up-trench.jpg', 'made-up-report.pdf'],
			mustOffer: ['← Building Control'],
			rowsAreOnlyRead: keptAsItWas
		}
	]
};
