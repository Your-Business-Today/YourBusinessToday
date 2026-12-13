import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

export const tradeReadyGrossStatusAgreement: PageAgreement = {
	route: '/tools/trade-ready/gross-status',
	agreed:
		'Trade Ready’s gross payment status checker, public and with no sign-in: how the person works, their construction turnover and four yes-or-no questions, read against HMRC’s business, turnover and compliance tests, with the turnover they need, how short they are or what they would keep, and how to apply and keep the status.',
	visits: [
		{
			name: 'with nothing answered yet',
			address: '/tools/trade-ready/gross-status',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: ['Could you be paid gross?', 'How do you work?', 'Answer the questions to see if you qualify.', 'How to apply'],
			mustOffer: ['Gross status', 'Sole trader', 'Partnership']
		}
	]
};

export const tradeReadyMakingTaxDigitalAgreement: PageAgreement = {
	route: '/tools/trade-ready/making-tax-digital',
	agreed:
		'Trade Ready’s Making Tax Digital readiness, public and with no sign-in: the person’s turnover and rent for a tax year, when that brings them into Making Tax Digital, the penalty for late updates, and seven steps to get ready, ticked off on the phone.',
	visits: [
		{
			name: 'with nothing typed yet',
			address: '/tools/trade-ready/making-tax-digital',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: ['Are you ready for Making Tax Digital?', 'Put in your turnover to see when you start.', 'Get ready', '0 of 7 ready'],
			mustOffer: ['MTD', '2024/25']
		}
	]
};
