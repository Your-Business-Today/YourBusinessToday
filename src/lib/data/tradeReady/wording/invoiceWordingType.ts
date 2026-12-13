import type { InvoiceCis, InvoiceDetails, InvoiceVat, LineKind } from '../invoice/invoiceDraft';
import type { InvoiceField } from '../invoice/invoiceGaps';
import type { Choice } from './refundWordingType';

export type PaperWording = {
	invoice: string;
	to: string;
	number: string;
	date: string;
	period: string;
	site: string;
	taxReference: string;
	vatNumber: string;
	net: string;
	vat: (rate: string) => string;
	reverseChargeVat: (rate: string) => string;
	total: string;
	cis: (rate: string, labour: string) => string;
	due: string;
	linesLabel: string;
	totalsLabel: string;
};

export type InvoiceWording = {
	heading: string;
	lead: string;
	you: string;
	to: string;
	job: string;
	fields: Record<keyof InvoiceDetails, string>;
	linesHeading: string;
	linesHint: string;
	description: string;
	type: string;
	kinds: Record<LineKind, string>;
	amount: string;
	addLine: string;
	removeLine: string;
	cisLabel: string;
	cisChoices: Record<InvoiceCis, Choice>;
	vatLabel: string;
	vatChoices: Record<InvoiceVat, Choice>;
	vatRates: (rate: string) => string;
	print: string;
	missing: (fields: string) => string;
	ready: string;
	missingNames: Record<InvoiceField, string>;
	paper: PaperWording;
};
