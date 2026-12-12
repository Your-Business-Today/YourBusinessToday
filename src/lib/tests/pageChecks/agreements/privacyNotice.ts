import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { deadlinesHolding, recordKindRow } from '../madeUp/madeUpDeadlines';
import type { PageAgreement } from './pageAgreement';

const address = `/organisations/${madeUpOrganisationId}/deadlines/privacy-notice`;
const customersKept = recordKindRow('customers', 'Six years after the last invoice', 'Our accountants');

export const privacyNoticeAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/deadlines/privacy-notice',
	agreed:
		"The organisation's privacy notice, filled from its details and the kinds of personal data record it keeps, with what is missing listed and a way to keep the notice as a version.",
	visits: [
		{
			name: 'with customer records kept',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding({ privacy_record_kinds: [customersKept] }),
			mustShow: ['Privacy notice', 'Harbour Lane Consulting Limited', 'Six years after the last invoice', 'Our accountants'],
			mustOffer: ['Save', 'Keep as version 1']
		},
		{
			name: 'with no kinds of record chosen yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => deadlinesHolding({}),
			mustShow: ['Privacy notice', 'Missing from the notice', 'The kinds of record we keep'],
			mustOffer: ['Save', "Open the organisation's details"]
		}
	]
};
