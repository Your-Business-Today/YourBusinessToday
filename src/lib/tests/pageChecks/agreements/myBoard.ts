import { emptyBoardHolding, myBoardHolding } from '../madeUp/madeUpMyBoard';
import type { PageAgreement } from './pageAgreement';

const address = '/my-board';

export const myBoardAgreement: PageAgreement = {
	route: '/my-board',
	agreed:
		'One line for every project the person owns or is on, whatever its status, and every idea they had that was never a project, what needs a look first: each with its company, its standing (Bugs open, Waiting on people, Stalled, On track, On hold, Idea or Done with a tick), who it waits on and the next step, a finished project still holding open tasks flagged, each opening its project or the Ideas page.',
	visits: [
		{
			name: 'with projects in every standing and an idea',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: myBoardHolding,
			mustShow: ['My board', 'Harbour Lane Portal', 'Bugs open', 'FIX: the yard map does not load', 'Quayside Ferry Bookings', 'Stalled', 'Dog Walking Rota', 'On hold', 'Allotment Swap Shop', '✓ Done', 'Closed, but one task still open', 'A golf game, tee to flag', 'Idea'],
			mustOffer: ['Harbour Lane Portal', 'A golf game, tee to flag']
		},
		{
			name: 'with nothing on the board yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: emptyBoardHolding,
			mustShow: ['My board', 'Nothing on your board yet. Start a project from Projects, or ask to be added to one.'],
			mustOffer: ['Projects']
		}
	]
};
