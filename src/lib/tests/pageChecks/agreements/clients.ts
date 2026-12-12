import { madeUpClients } from '../madeUp/madeUpCompanies';
import { salesRegisterHolding } from './salesRegisterData';
import type { PageAgreement } from './pageAgreement';

const address = '/clients';

export const clientsAgreement: PageAgreement = {
	route: '/clients',
	agreed:
		'The register of everyone who has signed: each company with its first contact, where it came from, who brought it in and whether it works with us now or is dormant.',
	visits: [
		{
			name: 'with clients on the register',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => salesRegisterHolding(madeUpClients, []),
			mustShow: ['Clients', 'Everyone who has signed, and works with us now or has before.', 'Elm Row Property Care', 'Hannah Whitlock', 'Dormant'],
			mustOffer: ['Elm Row Property Care', 'Gable End Roofing']
		},
		{
			name: 'with nobody signed yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => salesRegisterHolding([], []),
			mustShow: ['Clients', 'Nobody at this stage yet.'],
			mustOffer: ['Open Leads']
		}
	]
};
