import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

export const taxCalculatorAgreement: PageAgreement = {
	route: '/tax-calculator',
	agreed:
		'The public take-home and tax calculator: how a person earns, what they keep after tax and National Insurance, the figures it rests on with their gov.uk sources, and no sign-in.',
	visits: [
		{
			name: 'before anything is typed',
			address: '/tax-calculator',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			rowsAreOnlyRead: 'The breakdowns are the workings of the estimate, read and not acted on; what can be done is change the answers above them.',
			mustShow: ['Your money.', 'How do you earn?'],
			mustOffer: ['Tax calculator']
		}
	]
};
