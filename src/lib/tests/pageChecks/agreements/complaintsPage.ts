import { companyDetails } from '$lib/data/companyDetails';
import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

export const complaintsPageAgreement: PageAgreement = {
	route: '/complaints',
	agreed:
		'The complaints procedure, public and with no sign-in: where to write, how quickly we acknowledge and answer, and who reviews it if the person is still unhappy.',
	visits: [
		{
			name: 'as anyone sees it',
			address: '/complaints',
			isSignedIn: false,
			isEmpty: false,
			madeUp: () => nothingMadeUp,
			mustShow: ['How to complain', companyDetails.consultingEmail, 'If you are still unhappy'],
			mustOffer: []
		}
	]
};
