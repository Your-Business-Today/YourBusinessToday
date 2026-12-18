import { adminHolding, madeUpWaysBackIn } from '../madeUp/madeUpWaysBackIn';
import type { PageAgreement } from './pageAgreement';

const address = '/admin';

export const adminAgreement: PageAgreement = {
	route: '/admin',
	agreed:
		'The administrator\'s page: links to the Stripe payments to check, client documents, the trust facts, the phone lines, the company mail and the DDB transcripts; the ways back in asked for by people who lost their second step, each waiting one with a way to confirm it and remove their second step, and the trail of those confirmed with who confirmed each and when; the build models; and every account with its badges and its controls.',
	visits: [
		{
			name: 'with a way back in waiting and one confirmed',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => adminHolding(madeUpWaysBackIn),
			mustShow: ['Admin', 'Ways back in', 'priya.nair@example.test, asked 13 Dec, 10:00', 'second step removed', 'by sam.carter@example.test'],
			mustOffer: ['Remove their second step', 'Client documents', 'Trust and security facts', 'Phone lines', 'Company mail', 'DDB transcripts'],
			rowsAreOnlyRead: 'The confirmed ways back in are the trail of who removed whose second step and when, kept to be read and never changed.'
		},
		{
			name: 'with nobody waiting for a way back in',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => adminHolding([]),
			mustShow: ['Admin', 'Ways back in', 'Nobody is waiting for a way back in.'],
			mustOffer: ['Client documents', 'Trust and security facts', 'Phone lines', 'Company mail', 'DDB transcripts']
		}
	]
};
