import { trustFactsHolding } from '../madeUp/madeUpTrustFacts';
import type { PageAgreement } from './pageAgreement';

const address = '/admin/trust-facts';

export const adminTrustFactsAgreement: PageAgreement = {
	route: address,
	agreed:
		'The facts the trust and security page reads, each with when it was checked, and every running client portal with its own providers as recorded or as not recorded yet, with a form to record a fact and one to record a portal’s providers.',
	visits: [
		{
			name: 'with a fact recorded and two portals, one recorded',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => trustFactsHolding(true),
			mustShow: [
				'Trust and security facts',
				'Registered with the ICO under number ZZ000000',
				'Made Up Fire Portal',
				'Xero: invoices and contacts',
				'Made Up Property Portal',
				'Not recorded yet'
			],
			mustOffer: ['Record the fact', 'Record the providers'],
			rowsAreOnlyRead: 'Each fact and each portal’s providers are changed by recording them again with the forms below the lists.'
		},
		{
			name: 'with nothing recorded and no portal running',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => trustFactsHolding(false),
			mustShow: ['Trust and security facts', 'No fact is recorded yet.', 'No client portal is being built or in use'],
			mustOffer: ['Record the fact']
		}
	]
};
