import { madeUpSaidToYou, waitingOnYouHolding } from '../madeUp/madeUpWaitingOnYou';
import type { PageAgreement } from './pageAgreement';

const address = '/waiting-on-you';

export const waitingOnYouAgreement: PageAgreement = {
	route: '/waiting-on-you',
	agreed:
		'Everything that waits on the person across every project they are on, as their Claude reads it with list_waiting_on_me: the asks of them by kind, what was said to them and not yet seen (an answer to their ask, a message opening with their name, a task given to them) each with a press to mark it seen and one to mark all of it seen, the input asked of them on documents, their to-dos and the tasks in their name; each opening where it is acted on, narrowed to one company by its chips.',
	visits: [
		{
			name: 'with an answer and a task said to them and not seen yet',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => waitingOnYouHolding(madeUpSaidToYou),
			mustShow: ['Waiting on you', 'Said to you, not seen yet', 'A surveyor sees the weekly cashflow grid', 'An answer to your ask. Priya Nair', 'Tasks that name Sam', 'A task given to you'],
			mustOffer: ['Seen', 'Seen all of it']
		},
		{
			name: 'with one answer said to them and nothing else waiting',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => waitingOnYouHolding(madeUpSaidToYou.slice(0, 1)),
			mustShow: ['Said to you, not seen yet', 'Sam, yes to both questions', 'No question waits on you on any project.', 'No to-dos.'],
			mustOffer: ['Seen', 'A surveyor sees the weekly cashflow grid']
		}
	]
};
