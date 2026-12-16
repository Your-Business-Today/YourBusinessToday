import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveProgrammeHolding } from '../madeUp/madeUpJbbArchiveProgramme';
import type { PageAgreement } from './pageAgreement';

const programmeAddress = `/archive/jbb/projects/${alderRowId}/programme`;
const claimsAreRead = 'The claims are kept as the portal left them: notices, extensions and LADs claims are read, never raised, recorded or answered.';
const programmeIsRead = 'The programme is kept as the portal left it: its tasks, baselines, variations and extensions are read, never moved or edited.';

export const jbbArchiveProgrammeAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/programme',
	agreed:
		"A project's programme as the portal kept it: the movement against its latest baseline, the Gantt of its tasks with " +
		'progress, slips and the baselined position, the variations and extensions of time beneath on the same ruler, and the baselines taken; ' +
		"then its claims (Jewel's Notices of Delay and Extensions of Time, the client's LADs claims) and the RFIs tagged critical path, each on a tab of its own.",
	visits: [
		{
			name: "a project's programme",
			address: programmeAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveProgrammeHolding,
			mustShow: [
				'Alder Row: programme',
				'Completion has moved 14 day(s) against baseline “Made-up contract programme”',
				'Made-up scaffolding',
				'Made-up roof covering',
				'after Made-up scaffolding',
				'Made-up extra rooflight',
				'Lands on Made-up roof covering',
				'Made-up roof delay',
				'14 d claimed · not yet answered',
				'current yardstick'
			],
			mustOffer: [],
			rowsAreOnlyRead: programmeIsRead
		},
		{
			name: "a project's claims",
			address: `${programmeAddress}?view=claims`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveProgrammeHolding,
			mustShow: [
				'Notices of Delay — raised by Jewel',
				'Made-up roof delay notice',
				'Made-up rain stopped the roof.',
				'14 d claimed',
				'from NOD-01',
				'Made-up late handover',
				'Disputed',
				'9 Oct 2026 – 23 Oct 2026 · 14 days · £1,500.00/week',
				'£3,000.00'
			],
			mustOffer: [],
			rowsAreOnlyRead: claimsAreRead
		},
		{
			name: "a project's critical path RFIs",
			address: `${programmeAddress}?view=critical-rfis`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveProgrammeHolding,
			mustShow: ['Critical Path RFIs', 'Made-up rooflight kerb detail', 'Made-up truss spacing', 'Critical path', 'd outstanding', 'Response due 8 Oct 2026'],
			mustOffer: [],
			rowsAreOnlyRead: claimsAreRead
		}
	]
};
