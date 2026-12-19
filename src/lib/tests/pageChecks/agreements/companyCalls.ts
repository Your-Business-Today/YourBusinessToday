import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { callLogHolding, madeUpCallId, madeUpCallSummary } from '../madeUp/madeUpCallLog';
import type { PageAgreement } from './pageAgreement';

const callsAddress = `/organisations/${madeUpOrganisationId}/calls`;

export const companyCallsAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/calls',
	agreed: "Every call the voice agent took on the company's phone lines, newest first, with when, the line, the caller, how it ended and the agent's summary, each opening the call in full; and any stretch that could not be fetched named as a gap.",
	visits: [
		{
			name: 'one call kept and one gap',
			address: callsAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: callLogHolding,
			mustShow: ['Calls', 'Gap.', '+447700900901', madeUpCallSummary],
			mustOffer: []
		}
	]
};

export const companyCallAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/calls/[callId=uuid]',
	agreed: "One call in full: when, the line, its length and how it ended, the agent's summary, the call details it noted and the transcript.",
	visits: [
		{
			name: 'a call Ellie took',
			address: `${callsAddress}/${madeUpCallId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: callLogHolding,
			mustShow: ['Call from +447700900901', madeUpCallSummary, '184 seconds', '4 Quay Street', 'There is a leak under my kitchen sink.'],
			mustOffer: ['Calls'],
			rowsAreOnlyRead: 'A kept call is a record of what was said: it is read here, and nothing on it is changed.'
		}
	]
};
