import { madeUpProjectId, projectHolding } from '../madeUp/madeUpProject';
import type { PageAgreement } from './pageAgreement';

export const projectSiteMapAgreement: PageAgreement = {
	route: '/projects/[projectId]/site-map',
	agreed:
		"A product's site map: the journeys a person takes through its views, drawn from the journeys filed for it, and a plain word on how to file them while none are.",
	visits: [
		{
			name: 'with no journeys filed yet',
			address: `/projects/${madeUpProjectId}/site-map`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => projectHolding([]),
			mustShow: ['Harbour Lane Portal', 'No journeys have been filed for this product yet.'],
			mustOffer: ['Goals']
		}
	]
};
