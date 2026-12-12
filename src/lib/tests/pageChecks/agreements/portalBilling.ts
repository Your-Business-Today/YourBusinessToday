import { madeUpInvoiceIds } from '../madeUp/madeUpBooksMoneyIn';
import { portalBillingHolding } from '../madeUp/madeUpPortalBilling';
import type { PageAgreement } from './pageAgreement';

const linesAreRead = 'The lines are the invoice as Your Business Today raised it; a client reads them and pays, and changes none.';

export const portalBillingAgreement: PageAgreement = {
	route: '/portal/billing',
	agreed: 'Every invoice Your Business Today has raised to the client, with its lines, its VAT, what is still owed, and a way to open each one.',
	visits: [
		{
			name: 'with one invoice owed and one paid',
			address: '/portal/billing',
			isSignedIn: true,
			isEmpty: false,
			madeUp: portalBillingHolding,
			mustShow: ['Elm Row Property Care', 'VAT', '£1,200.00'],
			mustOffer: ['Open the invoice'],
			rowsAreOnlyRead: linesAreRead
		}
	]
};

export const portalBilledInvoiceAgreement: PageAgreement = {
	route: '/portal/billing/invoices/[invoiceId]',
	agreed: 'One invoice Your Business Today raised to the client, as it prints, with its PDF to download.',
	visits: [
		{
			name: 'issued and owed',
			address: `/portal/billing/invoices/${madeUpInvoiceIds.owed}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: portalBillingHolding,
			mustShow: ['Billed to', 'Elm Row Property Care', '£1,200.00'],
			mustOffer: ['Download PDF'],
			rowsAreOnlyRead: linesAreRead
		}
	]
};
