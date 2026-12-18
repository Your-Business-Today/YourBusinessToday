import { companyMailHolding, madeUpCompanyAddress, madeUpHeldSender } from '../madeUp/madeUpCompanyMail';
import type { PageAgreement } from './pageAgreement';

const address = '/admin/company-mail';

export const adminCompanyMailAgreement: PageAgreement = {
	route: address,
	agreed:
		'The latest mail received at company addresses on mail.yourbusiness.today, newest first: each with when it came and the address it was sent to, the company it was kept for by name alone, and mail to a handle no company holds shown as held with who sent it and its subject.',
	visits: [
		{
			name: 'with one email kept for a company and one held',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => companyMailHolding(true),
			mustShow: ['Company mail', madeUpCompanyAddress, 'Harbour Lane Consulting', 'nobody-yet@mail.yourbusiness.today', 'Held: no company holds this handle', madeUpHeldSender],
			mustOffer: ['Admin'],
			rowsAreOnlyRead: 'Received mail is the record of what arrived and where it was kept, read here and never changed.'
		},
		{
			name: 'with no mail received yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => companyMailHolding(false),
			mustShow: ['Company mail', 'No mail has been received at a company address yet.'],
			mustOffer: ['Admin']
		}
	]
};
