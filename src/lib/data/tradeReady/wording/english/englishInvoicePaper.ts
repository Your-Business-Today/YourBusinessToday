import type { PaperWording } from '../invoiceWordingType';

export const englishInvoicePaper: PaperWording = {
	invoice: 'Invoice',
	kinds: { labour: 'Labour', materials: 'Materials' },
	to: 'To',
	number: 'Invoice number',
	date: 'Date',
	period: 'Work done',
	site: 'Site',
	taxReference: 'UTR',
	vatNumber: 'VAT number',
	net: 'Total before VAT',
	vat: (rate) => `VAT at ${rate}`,
	reverseChargeVat: (rate) => `VAT the customer must account for at ${rate}`,
	total: 'Invoice total',
	cis: (rate, labour) => `Less CIS at ${rate} on labour of ${labour}`,
	due: 'Amount due',
	linesLabel: 'What is charged',
	totalsLabel: 'Totals'
};
