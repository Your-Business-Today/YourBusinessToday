import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { staffRegisterHolding } from '../madeUp/madeUpStaffRegister';
import type { PageAgreement } from './pageAgreement';

export const organisationAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]',
	agreed:
		'One organisation as its staff see it: everyone on it, its details, the modules switched on, its sitting directors, its billing and its data exports, each on a tab of its own.',
	visits: [
		{
			name: 'with its people and modules, seen by YBT staff',
			address: `/organisations/${madeUpOrganisationId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => staffRegisterHolding(true),
			mustShow: ['Harbour Lane Consulting', 'Everyone on Harbour Lane Consulting is on every project under it.', 'Sam Carter', 'Priya Nair'],
			mustOffer: ['Delete']
		}
	]
};
