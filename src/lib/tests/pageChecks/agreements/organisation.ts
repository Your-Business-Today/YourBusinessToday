import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import type { PageAgreement } from './pageAgreement';

export const organisationAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]',
	agreed: "One organisation's own page: who is on it, the modules it has switched on, its details with the connectors its Claude found and what each holds, its billing and its exports.",
	visits: [
		{
			name: 'with Sales and Deadlines switched on',
			address: `/organisations/${madeUpOrganisationId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding({}),
			mustShow: ['Harbour Lane Consulting', 'Everyone on Harbour Lane Consulting is on every project under it.', 'Priya Nair'],
			mustOffer: ['Delete', 'Invite person']
		}
	]
};
