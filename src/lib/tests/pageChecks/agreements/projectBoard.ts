import { customerPortalHolding, madeUpProjectId, projectHolding } from '../madeUp/madeUpProject';
import type { PageAgreement } from './pageAgreement';

const address = `/projects/${madeUpProjectId}`;

export const projectBoardAgreement: PageAgreement = {
	route: '/projects/[projectId]',
	agreed:
		'One project: its name, its type with the reference project it follows, where its code and site are, a way to edit it and to add a task, and its board of work.',
	visits: [
		{
			name: 'a customer portal following its reference',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => customerPortalHolding([]),
			mustShow: ['Harbour Lane Portal', 'Customer portal'],
			mustOffer: ['Add task', 'Customer portal']
		},
		{
			name: 'a project with no type and no work yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => projectHolding([]),
			mustShow: ['Harbour Lane Portal'],
			mustOffer: ['Add task']
		}
	]
};
