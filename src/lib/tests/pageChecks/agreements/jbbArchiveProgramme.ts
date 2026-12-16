import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveProgrammeHolding } from '../madeUp/madeUpJbbArchiveProgramme';
import type { PageAgreement } from './pageAgreement';

const programmeIsRead = 'The programme is kept as the portal left it: its tasks, baselines, variations and extensions are read, never moved or edited.';

export const jbbArchiveProgrammeAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/programme',
	agreed:
		"A project's programme as the portal kept it: the movement against its latest baseline, the Gantt of its tasks with " +
		'progress, slips and the baselined position, the variations and extensions of time beneath on the same ruler, and the baselines taken.',
	visits: [
		{
			name: "a project's programme",
			address: `/archive/jbb/projects/${alderRowId}/programme`,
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
		}
	]
};
