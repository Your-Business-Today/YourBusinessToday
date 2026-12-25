import { builtProducts, whatWeHaveBuiltLabel, whatWeHaveBuiltPath } from '$lib/data/builtProducts';
import { callOutPageAgreement } from './callOutPage';
import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const productNames = builtProducts.map(({ name }) => name);
const productStages = builtProducts.map(({ stage }) => stage);
const productWebsiteLinks = builtProducts.map(({ websiteHost }) => `Visit ${websiteHost}`);

export const whatWeHaveBuiltPageAgreement: PageAgreement = {
	route: whatWeHaveBuiltPath,
	agreed: 'The products Your Business Today has built under its own name, read by anyone with no sign-in: each with its stage, such as in trial, and a link to its own site, naming no client or building.',
	visits: [
		{
			name: 'as anyone sees it',
			address: whatWeHaveBuiltPath,
			isSignedIn: false,
			isEmpty: false,
			madeUp: () => nothingMadeUp,
			mustShow: [whatWeHaveBuiltLabel, ...productNames, ...productStages],
			mustOffer: productWebsiteLinks
		}
	]
};

/** The pages anyone reads with no sign-in: the marketing pages, and the call-out page an engineer opens from their text. */
export const publicSitePageAgreements = [whatWeHaveBuiltPageAgreement, callOutPageAgreement];
