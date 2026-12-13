import { ideasHolding, madeUpIdeaRows } from '../madeUp/madeUpIdeas';
import type { PageAgreement } from './pageAgreement';

const address = '/ideas';

export const ideasAgreement: PageAgreement = {
	route: '/ideas',
	agreed:
		'The ideas waiting, the stage before a project, ranked by priority with the next best first: each with its rank and a way to move it up, down or to the top, its summary, the opening of its detail, its category and who had it, a way to add one, to move a project on hold here, and to edit, promote or delete each.',
	visits: [
		{
			name: 'with ideas waiting',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => ideasHolding(madeUpIdeaRows),
			mustShow: ['Ideas', 'Rank', 'A racing game for bait boats', 'Two players race bait boats round a lake', 'Game', 'Dog Walking Rota', 'Was a project', 'Service', 'Sam Carter', '10 Dec 2026'],
			mustOffer: ['New idea', 'Move a project here', 'Top', 'Up', 'Down', 'Edit', 'Promote', 'Delete']
		},
		{
			name: 'with no ideas yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => ideasHolding([]),
			mustShow: ['Ideas', 'No ideas yet. Add one, or move a project on hold here.'],
			mustOffer: ['New idea', 'Move a project here']
		}
	]
};
