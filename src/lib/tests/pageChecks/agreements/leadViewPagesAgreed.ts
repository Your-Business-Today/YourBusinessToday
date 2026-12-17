import { madeUpBrainPageIds } from '../madeUp/madeUpBusinessBrain';
import { portalBillingHolding } from '../madeUp/madeUpPortalBilling';
import { firstTermsAgreements } from './firstTermsPagesAgreed';
import { leadViewHolding } from './leadViewHolding';
import { leadExportAgreements } from './leadExportPagesAgreed';
import { meetingSavingsAgreement } from './meetingSavings';
import { preOnboardingAnswersPageAgreement } from './preOnboardingAnswersPage';
import type { PageAgreement } from './pageAgreement';

const headerIsRead = 'The header says where the person is and links to each part of their portal; it holds nothing to change.';

const portalHomeAgreement: PageAgreement = {
	route: '/portal',
	agreed: "A client contact's home: who they are signed in as, and the way to their business brain, their workflow map, their savings once they have answered our questions, and connecting their Claude, before any portal is built for them.",
	visits: [
		{
			name: 'a contact of a business with no portal built',
			address: '/portal',
			isSignedIn: true,
			isEmpty: false,
			madeUp: leadViewHolding,
			mustShow: ['Elm Row Property Care', 'Your business brain', 'Your workflow map', 'Your savings'],
			mustOffer: ['Your business brain', 'Your workflow map', 'Your savings', 'Connect your Claude'],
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

/** What a lead's contact sees before any portal is built: the questions page, their own login, and the meeting screen whose savings it repeats. */
export const leadViewAgreements: PageAgreement[] = [
	portalHomeAgreement,
	portalBrainAgreement,
	portalBrainPageAgreement,
	...leadExportAgreements,
	meetingSavingsAgreement,
	preOnboardingAnswersPageAgreement,
	...firstTermsAgreements
];
