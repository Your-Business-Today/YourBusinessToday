import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { callFailuresHolding, madeUpFailureKind, noCallFailuresHolding } from '../madeUp/madeUpCallFailures';
import type { PageAgreement } from './pageAgreement';

const failuresAddress = `/organisations/${madeUpOrganisationId}/calls/failures`;

export const companyCallFailuresAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/calls/failures',
	agreed: "The company's calls over the last thirty days, or the days asked for, sorted into normal and failed as jewel-telephony's summary did: the counts, the failure rate, the median length, the calls with nothing said and the quick hang-ups, then each way calls failed with its lines and when it was last seen.",
	visits: [
		{
			name: 'one call that failed today',
			address: failuresAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: callFailuresHolding,
			mustShow: ['Failed calls', 'Failure rate', '50%', madeUpFailureKind],
			mustOffer: ['Calls'],
			rowsAreOnlyRead: 'The summary is worked out from the kept calls: it is read here, and nothing on it is changed.'
		},
		{
			name: 'no calls kept',
			address: failuresAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: noCallFailuresHolding,
			mustShow: ['No call failed in these days.'],
			mustOffer: ['Calls']
		}
	]
};
