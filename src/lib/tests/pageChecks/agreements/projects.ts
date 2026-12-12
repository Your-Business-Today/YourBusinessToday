import { madeUpListedProjects, projectsListHolding } from '../madeUp/madeUpProjectsList';
import type { PageAgreement } from './pageAgreement';

const address = '/projects';

export const projectsAgreement: PageAgreement = {
	route: '/projects',
	agreed:
		'The projects a person owns or is on, in their own order under a tab for each status, each opening its own page, with a way to start one; a project moved to Ideas is left off until its idea is promoted.',
	visits: [
		{
			name: 'with projects, one of them moved to Ideas',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => projectsListHolding(madeUpListedProjects),
			mustShow: ['Projects', 'Harbour Lane Portal', 'Building'],
			mustOffer: ['New project', 'Harbour Lane Portal']
		},
		{
			name: 'with no projects yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => projectsListHolding([]),
			mustShow: ['Projects'],
			mustOffer: ['New project']
		}
	]
};
