import { quotedCompanyId, quotesKept } from '../madeUp/madeUpQuotes';
import type { PageAgreement } from './pageAgreement';

export const leadQuoteTabAgreement: PageAgreement = {
	route: '/[register=salesRegister]/[clientId]/quote',
	agreed: "Our own quote for a company on YBT's register, as the company's Quote tab shows it: its lines and fees with their VAT, its totals and its terms.",
	visits: [
		{
			name: 'quoted, in its second version',
			address: `/clients/${quotedCompanyId}/quote`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: quotesKept,
			mustShow: ['Portal set-up and support', '2 × £300.00 less 10%: £540.00 a month, plus VAT at 20%', 'Each month'],
			mustOffer: ['Print'],
			rowsAreOnlyRead: 'A filed version is never changed: its lines are read, and a change is a new version filed on the Quotes page.'
		}
	]
};
