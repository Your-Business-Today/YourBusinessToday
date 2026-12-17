import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpOtherTradingName } from '../madeUp/madeUpBusinessProfile';
import {
	madeUpGutterOffering,
	madeUpOpenBoard,
	madeUpOwnAdId,
	madeUpOwnAdWithAnOffer,
	madeUpRoofAdId,
	madeUpRoofOffering,
	madeUpSwappedAd,
	madeUpSwappedAdId,
	madeUpWallOffering
} from '../madeUp/madeUpSkillSwaps';
import type { PageAgreement } from './pageAgreement';

const adRoute = '/businesses/swaps/[adId=uuid]';
const offersAreRead = 'An offer is read here; only the poster presses Accept on one, which closes the ad.';

export const skillSwapBoardAgreement: PageAgreement = {
	route: '/businesses/swaps',
	agreed: "The skill swap board: the open ads of businesses on Your Business Today, newest first, and the form that puts up an ad for a business the visitor manages.",
	visits: [
		{
			name: 'a roofer offering to paint a roof',
			address: '/businesses/swaps',
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding(madeUpOpenBoard),
			mustShow: ['Skill swap', madeUpRoofOffering, madeUpOtherTradingName],
			mustOffer: ['Post ad'],
			rowsAreOnlyRead: 'An ad is opened from its row to make an offer on it.'
		}
	]
};

export const skillSwapAdAgreement: PageAgreement = {
	route: adRoute,
	agreed: 'One skill swap ad: what the business will do and where, the offers the visitor may see, the form that offers a skill back, and Accept for the poster.',
	visits: [
		{
			name: "another business's open ad",
			address: `/businesses/swaps/${madeUpRoofAdId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding(madeUpOpenBoard),
			mustShow: [madeUpRoofOffering, madeUpOtherTradingName],
			mustOffer: ['Make offer']
		},
		{
			name: 'your own ad with an offer',
			address: `/businesses/swaps/${madeUpOwnAdId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding(madeUpOwnAdWithAnOffer),
			mustShow: [madeUpWallOffering, madeUpGutterOffering],
			mustOffer: ['Accept'],
			rowsAreOnlyRead: offersAreRead
		},
		{
			name: 'your ad once swapped',
			address: `/businesses/swaps/${madeUpSwappedAdId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => deadlinesHolding(madeUpSwappedAd),
			mustShow: [`Swapped with ${madeUpOtherTradingName}`],
			mustOffer: [],
			rowsAreOnlyRead: offersAreRead
		}
	]
};
