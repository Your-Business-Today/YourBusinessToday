import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

export const tradeReadyRefundCheckAgreement: PageAgreement = {
	route: '/tools/trade-ready',
	agreed:
		'Trade Ready’s refund check for a CIS subcontractor, public and with no sign-in: what they were paid, the rate taken off and their work costs, a rough refund worked out on the phone with its gov.uk source, and a way into the ranked checklist.',
	visits: [
		{
			name: 'with nothing typed yet',
			address: '/tools/trade-ready',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: ['Are you owed a CIS refund?', 'Total paid to you before CIS was taken off', 'How much gets taken off?', 'Your work costs', 'Type what you have been paid to see your estimate.'],
			mustOffer: ['Refund check', 'My checklist', 'I know the exact amount taken off', 'Get my full checklist']
		}
	]
};

export const tradeReadyChecklistAgreement: PageAgreement = {
	route: '/tools/trade-ready/checklist',
	agreed:
		'Trade Ready’s checklist: five quick questions, one at a time, then every item ranked by the money at stake for this person, each with its status, why it matters and how to sort it, and an action plan to print.',
	visits: [
		{
			name: 'before any question is answered',
			address: '/tools/trade-ready/checklist',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: ['Question 1 of 5', 'What is your trade?'],
			mustOffer: ['Electrician', 'Something else', 'Back']
		}
	]
};
