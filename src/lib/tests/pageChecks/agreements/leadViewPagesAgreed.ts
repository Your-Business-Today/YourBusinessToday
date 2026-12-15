import { madeUpBrainPageIds } from '../madeUp/madeUpBusinessBrain';
import { leadViewTables } from '../madeUp/madeUpLeadView';
import { madeUpClientId, portalBillingHolding } from '../madeUp/madeUpPortalBilling';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import { clientOrganisationId, withClientMaps } from './workflowMaps';
import type { PageAgreement } from './pageAgreement';

const headerIsRead = 'The header says where the person is and links to each part of their portal; it holds nothing to change.';

/** A business with no portal built: its contact signed in, its organisation holding a brain and two maps, and its quote waiting on them. */
export function leadViewHolding(): MadeUpData {
	const withMaps = withClientMaps(portalBillingHolding(), madeUpClientId);
	return madeUpTogether(withMaps, { tables: leadViewTables(madeUpClientId, clientOrganisationId) });
}

const portalHomeAgreement: PageAgreement = {
	route: '/portal',
	agreed: "A client contact's home: who they are signed in as, and the way to their business brain, their workflow map and connecting their Claude, before any portal is built for them.",
	visits: [
		{
			name: 'a contact of a business with no portal built',
			address: '/portal',
			isSignedIn: true,
			isEmpty: false,
			madeUp: leadViewHolding,
			mustShow: ['Elm Row Property Care', 'Your business brain', 'Your workflow map'],
			mustOffer: ['Your business brain', 'Your workflow map', 'Connect your Claude'],
			rowsAreOnlyRead: headerIsRead
		}
	]
};

const portalBrainAgreement: PageAgreement = {
	route: '/portal/brain',
	agreed: "A business's own brain as its contact reads it: every page in use, by part, each opening to its words.",
	visits: [
		{
			name: 'a brain with two pages in use',
			address: '/portal/brain',
			isSignedIn: true,
			isEmpty: false,
			madeUp: leadViewHolding,
			mustShow: ['Your business brain', 'How a quote is written', 'How an invoice is raised'],
			mustOffer: []
		},
		{
			name: 'before anything is written down',
			address: '/portal/brain',
			isSignedIn: true,
			isEmpty: false,
			madeUp: portalBillingHolding,
			mustShow: ['Your business brain', 'Nothing has been written down about Elm Row Property Care yet.'],
			mustOffer: []
		}
	]
};

const portalBrainPageAgreement: PageAgreement = {
	route: '/portal/brain/[pageId=uuid]',
	agreed: "One page of a business's own brain: its words and where they came from, read only.",
	visits: [
		{
			name: 'a page in use',
			address: `/portal/brain/${madeUpBrainPageIds.quoting}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: leadViewHolding,
			mustShow: ['How a quote is written', 'The office prices each job from the rate card.', 'Call with the office manager'],
			mustOffer: ['Your business brain']
		}
	]
};

/** What a lead's contact sees from their own login before any portal is built. */
export const leadViewAgreements: PageAgreement[] = [portalHomeAgreement, portalBrainAgreement, portalBrainPageAgreement];
