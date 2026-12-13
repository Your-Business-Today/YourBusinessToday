import type { InvoiceWording } from '../invoiceWordingType';
import { englishInvoicePaper } from './englishInvoicePaper';

export const englishInvoiceWording: InvoiceWording = {
	heading: 'Invoice builder',
	lead: 'Fill it in, check the totals, then print or save it as a PDF. Saved on this phone only, never sent anywhere.',
	you: 'Your details',
	to: 'Who it is for',
	job: 'The job',
	fields: {
		name: 'Your name or business name',
		address: 'Your address',
		taxReference: 'Your tax reference (UTR, optional)',
		vatNumber: 'Your VAT number',
		contractorName: 'Contractor’s name',
		contractorAddress: 'Contractor’s address',
		number: 'Invoice number',
		date: 'Invoice date',
		period: 'Work done (dates or week ending)',
		site: 'Site or job address'
	},
	linesHeading: 'What you are charging for',
	linesHint: 'Put materials on their own line: CIS is only taken off the labour.',
	description: 'Description',
	type: 'Type',
	kinds: { labour: 'Labour', materials: 'Materials' },
	amount: 'Amount before VAT',
	addLine: 'Add a line',
	removeLine: 'Remove line',
	cisLabel: 'CIS the contractor takes off',
	cisChoices: {
		registered: { label: '20%', detail: 'Registered for CIS' },
		unregistered: { label: '30%', detail: 'Not registered' },
		gross: { label: 'Nothing', detail: 'Gross payment status' }
	},
	vatLabel: 'Are you VAT registered?',
	vatChoices: {
		none: { label: 'No', detail: '' },
		reverseCharge: { label: 'Yes, reverse charge', detail: 'Contractor is VAT and CIS registered and not the end user' },
		standard: { label: 'Yes, normal VAT', detail: 'Homeowner or end user' }
	},
	vatRates: (rate) => `VAT is shown at the standard ${rate}. Some work, such as building new homes, has a different rate: check with your accountant.`,
	print: 'Print or save as PDF',
	missing: (fields) => `Still missing: ${fields}`,
	ready: 'Has everything an invoice needs.',
	missingNames: {
		name: 'your name',
		address: 'your address',
		contractorName: 'the contractor’s name',
		contractorAddress: 'the contractor’s address',
		number: 'the invoice number',
		date: 'the invoice date',
		period: 'when the work was done',
		amount: 'an amount',
		vatNumber: 'your VAT number'
	},
	paper: englishInvoicePaper,
	paperInEnglish: null
};
