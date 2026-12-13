import { madeUpNotificationRows, notificationsHolding } from '../madeUp/madeUpNotifications';
import type { PageAgreement } from './pageAgreement';

const address = '/notifications';

export const notificationsAgreement: PageAgreement = {
	route: '/notifications',
	agreed:
		'Everything the person has been told of, newest first, one line per task, goal, room or project error: who said or did what on which, when, and how many unread, each opening what it is about.',
	visits: [
		{
			name: 'with an error reported and a message on a task',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => notificationsHolding(madeUpNotificationRows),
			mustShow: ['Notifications', 'The project’s system reported the error', 'Timed out reading the valuation sheet', 'Priya Nair said on the task', 'Can you check the totals row?'],
			mustOffer: ['Open error', 'Open task', 'Mark all read']
		},
		{
			name: 'with nothing yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => notificationsHolding([]),
			mustShow: ['Notifications', 'Nothing yet', 'reports an error'],
			mustOffer: ['Open your projects']
		}
	]
};
