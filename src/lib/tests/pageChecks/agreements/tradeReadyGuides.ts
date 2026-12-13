import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

export const tradeReadySetUpAgreement: PageAgreement = {
	route: '/tools/trade-ready/getting-set-up',
	agreed:
		'Trade Ready’s guide to getting set up as a subcontractor, public and with no sign-in: what to have ready, registering for Self Assessment and by when, waiting for the UTR letter with an example of it, registering for CIS with the helpline, telling contractors, setting up the paperwork, and what changes for a limited company.',
	visits: [
		{
			name: 'as anyone sees it',
			address: '/tools/trade-ready/getting-set-up',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: [
				'Getting set up as a subbie',
				'Register for Self Assessment',
				'Wait for your UTR letter',
				'0300 200 3210',
				'Working through your own limited company?'
			],
			mustOffer: ['Get set up', 'See the key dates'],
			rowsAreOnlyRead: 'The steps are a guide to read in order; there is nothing to change in them.'
		}
	]
};

export const tradeReadyKeyDatesAgreement: PageAgreement = {
	route: '/tools/trade-ready/key-dates',
	agreed:
		'Trade Ready’s key dates, public and with no sign-in: every tax date ahead from the rule files, soonest first and the next one picked out, Making Tax Digital updates only for someone it applies to, the monthly CIS statement day, and what a missed deadline costs.',
	visits: [
		{
			name: 'with nothing answered yet',
			address: '/tools/trade-ready/key-dates',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: ['Key dates', 'Coming up next', 'Your CIS statement is due', 'If you miss a deadline', 'Tax return late'],
			mustOffer: ['Key dates'],
			rowsAreOnlyRead: 'Each date comes from the tax-year rule files and is there to read; nothing on the page changes it.'
		}
	]
};

export const tradeReadyWhoToCallAgreement: PageAgreement = {
	route: '/tools/trade-ready/who-to-call',
	agreed:
		'Trade Ready’s who to call, public and with no sign-in: HMRC’s Self Assessment and CIS helplines with their hours, what to have ready, other ways to reach HMRC, how to spot a fake HMRC call, and free independent help.',
	visits: [
		{
			name: 'as anyone sees it',
			address: '/tools/trade-ready/who-to-call',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: ['Who to call', 'Self Assessment helpline', 'CIS helpline', 'Before you call, have ready', 'Spot a fake HMRC call'],
			mustOffer: ['Call 0300 200 3310', 'Call 0300 200 3210', 'TaxAid']
		}
	]
};
