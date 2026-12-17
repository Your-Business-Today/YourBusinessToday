import { firstTermsTitle } from '$lib/data/leadFirstTerms/firstTermsVersion';
import { openYourBusinessPath } from '$lib/data/selfDeclaredBusiness/openingRules';
import { withAccountHolderSignedIn } from '../madeUp/madeUpSecondSteps';
import type { PageAgreement } from './pageAgreement';

export const openYourBusinessAgreement: PageAgreement = {
	route: openYourBusinessPath,
	agreed:
		'Where an account nobody invited finds its company on Companies House, reads the first terms for a business that connects by itself, and accepts them to open its own business; with a way to book a call instead.',
	visits: [
		{
			name: 'an account that has not searched yet',
			address: openYourBusinessPath,
			isSignedIn: true,
			isEmpty: false,
			madeUp: withAccountHolderSignedIn,
			mustShow: ['Open your business', firstTermsTitle, 'What this is for', 'If you stop'],
			mustOffer: ['Search Companies House', 'Book your free discovery call']
		}
	]
};
