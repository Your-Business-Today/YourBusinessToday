import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpReviewedOwnProfile, madeUpTradingName } from '../madeUp/madeUpBusinessProfile';
import type { PageAgreement } from './pageAgreement';

const address = `/organisations/${madeUpOrganisationId}/profile`;
const saveProfile = 'Save profile';

export const businessProfileAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/profile',
	agreed: "An organisation's business profile as others read it, whether it is published, the reviews left on it, and for a manager the form that edits it and the press that publishes or withdraws it.",
	visits: [
		{
			name: 'a published profile',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding(madeUpReviewedOwnProfile),
			mustShow: ['Business profile', madeUpTradingName, 'builder, loft conversions, bricklaying', 'Published: anyone signed in can find this profile.', 'Our loft conversion came in on budget.'],
			mustOffer: [saveProfile, 'Withdraw profile'],
			rowsAreOnlyRead: 'Reviews of your own business are read here; only their writers change them.'
		},
		{
			name: 'no profile yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => deadlinesHolding({}),
			mustShow: ['No business profile yet.'],
			mustOffer: [saveProfile]
		}
	]
};
