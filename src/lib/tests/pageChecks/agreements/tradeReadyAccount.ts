import { nothingMadeUp } from '../standIn/madeUpData';
import { withNothingSaved, withSaveAndReminders } from '../madeUp/madeUpTradeReadyAccount';
import type { PageAgreement } from './pageAgreement';

const address = '/tools/trade-ready/account';

export const tradeReadyAccountAgreement: PageAgreement = {
	route: address,
	agreed:
		'Trade Ready’s free account page: signed out, what a free account gives and the way to sign in or create one, coming straight back; signed in, whether the checklist is saved to the account and the press to save it, and once saved, email reminders the day before CIS statement and tax dates, turned on only by the person agreeing to the words shown, and off again at any time.',
	visits: [
		{
			name: 'signed out',
			address,
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: ['Save to a free account', 'come back on any phone or computer'],
			mustOffer: ['Sign in or create a free account']
		},
		{
			name: 'signed in with nothing saved yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: withNothingSaved,
			mustShow: ['Signed in as sam.carter@example.test', 'Nothing is saved to your account yet', 'Save your checklist first'],
			mustOffer: ['Save my checklist to my account']
		},
		{
			name: 'signed in with the checklist saved and reminders on',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: withSaveAndReminders,
			mustShow: ['Saved to your account, last saved 13/12/2026 09:30', 'changes save to your account as you go', 'Reminders are on.'],
			mustOffer: ['Turn reminders off']
		}
	]
};
