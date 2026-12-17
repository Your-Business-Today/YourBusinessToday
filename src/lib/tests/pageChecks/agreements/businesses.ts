import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpOtherBusinessId, madeUpOtherTradingName, madeUpReviewWords, madeUpReviewedBusiness } from '../madeUp/madeUpBusinessProfile';
import type { PageAgreement } from './pageAgreement';

export const businessFinderAgreement: PageAgreement = {
	route: '/businesses',
	agreed: 'The finder for businesses on Your Business Today: a trade and a town or postcode, and the published businesses that travel there, nearest first, each with its reviews.',
	visits: [
		{
			name: 'before a search',
			address: '/businesses',
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => deadlinesHolding({}),
			mustShow: ['Find a business', 'Name a trade and a town or postcode to see who works there.'],
			mustOffer: ['Find']
		}
	]
};

export const businessPageAgreement: PageAgreement = {
	route: '/businesses/[organisationId=uuid]',
	agreed: "Another business's published profile with its reviews, and the form that leaves or changes the visitor's own review.",
	visits: [
		{
			name: 'a reviewed roofer',
			address: `/businesses/${madeUpOtherBusinessId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding(madeUpReviewedBusiness),
			mustShow: [madeUpOtherTradingName, '4.5 stars from 2 reviews', madeUpReviewWords, 'Priya Shah'],
			mustOffer: ['Save review'],
			rowsAreOnlyRead: 'A review is read here; each person changes only their own, with the form beside it.'
		}
	]
};
