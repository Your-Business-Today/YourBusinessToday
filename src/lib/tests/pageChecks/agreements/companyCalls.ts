import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { callLogHolding, madeUpCallId, madeUpCallSummary } from '../madeUp/madeUpCallLog';
import { callWeekHolding, madeUpCallBackSummary, madeUpSalesSummary, madeUpUrgentSummary, quietCallWeekHolding } from '../madeUp/madeUpCallWeek';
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
			mustOffer: ['Weekly review', 'Failed calls']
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

export const companyWeeklyCallReviewAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/calls/weekly',
	agreed: "The company's calls over the last full week, Monday to Sunday UK time, as the Monday review gave them: how many came in each way, the urgent calls, the calls needing a call back, who callers asked for, the sales calls and the silent hang-ups, with no caller's number; and the weeks either side.",
	visits: [
		{
			name: 'a week with an urgent call, a call back, a sales call and a silent hang-up',
			address: `${callsAddress}/weekly`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: callWeekHolding,
			mustShow: ['Week of', 'Needs a call back', madeUpUrgentSummary, madeUpCallBackSummary, madeUpSalesSummary, 'Dan Hughes', '1 of 4 calls'],
			mustOffer: ['Calls', 'Week before'],
			rowsAreOnlyRead: "A week's review is worked out from the kept calls: it is read here, and nothing on it is changed."
		},
		{
			name: 'a week with no calls',
			address: `${callsAddress}/weekly`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: quietCallWeekHolding,
			mustShow: ['No urgent calls.', 'Nothing waiting on a call back.'],
			mustOffer: ['Calls']
		}
	]
};
