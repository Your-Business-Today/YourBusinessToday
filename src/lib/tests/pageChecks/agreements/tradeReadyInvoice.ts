import { nothingMadeUp } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

export const tradeReadyInvoiceAgreement: PageAgreement = {
	route: '/tools/trade-ready/invoice',
	agreed:
		'Trade Ready’s invoice builder, public and with no sign-in: the subcontractor’s and contractor’s details, the job, labour and materials lines, the CIS rate and VAT treatment with the reverse charge wording, what the invoice still lacks, and the invoice itself ready to print or save as a PDF.',
	visits: [
		{
			name: 'with nothing typed yet',
			address: '/tools/trade-ready/invoice',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			rowsAreOnlyRead: 'The invoice’s lines and totals are the invoice as it will print, read and not acted on; they change from the form above.',
			mustShow: ['Invoice builder', 'Your details', 'What you are charging for', 'CIS the contractor takes off', 'Still missing:'],
			mustOffer: ['Invoice', 'Add a line', 'Print or save as PDF']
		}
	]
};

export const tradeReadyStatementsAgreement: PageAgreement = {
	route: '/tools/trade-ready/statements',
	agreed:
		'Trade Ready’s CIS statement tracker, public and with no sign-in: when the next statements are due, a form to log each monthly statement, each one checked against the CIS rate, the months missing between statements, the year’s totals, a way to carry them into the refund check and a CSV for an accountant.',
	visits: [
		{
			name: 'with nothing logged yet',
			address: '/tools/trade-ready/statements',
			isSignedIn: false,
			isEmpty: true,
			madeUp: () => nothingMadeUp,
			mustShow: ['Your CIS statements', 'Log a statement', 'No statements logged yet.'],
			mustOffer: ['Statements', 'Save statement']
		}
	]
};
