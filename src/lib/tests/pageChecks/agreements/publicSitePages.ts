import { builtProducts, whatWeHaveBuiltLabel, whatWeHaveBuiltPath } from '$lib/data/builtProducts';
import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const productNames = builtProducts.map(({ name }) => name);
const productStages = builtProducts.map(({ stage }) => stage);
const productWebsiteLinks = builtProducts.map(({ websiteHost }) => `Visit ${websiteHost}`);

export const homePageAgreement: PageAgreement = {
	route: '/',
	agreed: 'The front page of the public site, read by anyone with no sign-in, with one link to the products we have built beside the case study.',
	visits: [{ name: 'as anyone sees it', address: '/', isSignedIn: false, isEmpty: false, madeUp: () => nothingMadeUp, mustShow: ['Who we have built for'], mustOffer: ['Read the case study', whatWeHaveBuiltLabel] }]
};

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

/** The public site's marketing pages, each read by anyone with no sign-in. */
export const publicSitePageAgreements = [homePageAgreement, whatWeHaveBuiltPageAgreement];
