import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

export const tradeReadyExpensesAgreement: PageAgreement = {
	route: '/tools/trade-ready/expenses',
	agreed:
		'Trade Ready’s expenses by trade, public and with no sign-in: the costs this person’s trade and every trade can usually claim, work miles at the gov.uk rates, what it all saves in tax, the trading allowance where it beats their costs, what is not allowed, and a way to carry the total into the refund check.',
	visits: [
		{
			name: 'with nothing typed yet',
			address: '/tools/trade-ready/expenses',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: ['What you can claim', 'Every trade', 'Getting to site', 'Usually not allowed', 'Put in what you spend to see what it saves you.'],
			mustOffer: ['Expenses', 'What GOV.UK says you can claim']
		}
	]
};
