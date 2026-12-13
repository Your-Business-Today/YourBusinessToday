export type LineKind = 'labour' | 'materials';

export type InvoiceLine = { description: string; kind: LineKind; amount: string };

export type InvoiceCis = 'registered' | 'unregistered' | 'gross';

export type InvoiceVat = 'none' | 'reverseCharge' | 'standard';

export type InvoiceDetails = {
	name: string;
	address: string;
	taxReference: string;
	vatNumber: string;
	contractorName: string;
	contractorAddress: string;
	number: string;
	date: string;
	period: string;
	site: string;
};

export type InvoiceDraft = InvoiceDetails & { lines: InvoiceLine[]; cis: InvoiceCis; vat: InvoiceVat };

export const lineKinds = { labour: 'labour', materials: 'materials' } as const satisfies Record<LineKind, LineKind>;

export const invoiceCisChoices = {
	registered: 'registered',
	unregistered: 'unregistered',
	gross: 'gross'
} as const satisfies Record<InvoiceCis, InvoiceCis>;

export const invoiceVatChoices = {
	none: 'none',
	reverseCharge: 'reverseCharge',
	standard: 'standard'
} as const satisfies Record<InvoiceVat, InvoiceVat>;

export const blankLine = (kind: LineKind): InvoiceLine => ({ description: '', kind, amount: '' });

export const blankDetails: InvoiceDetails = {
	name: '',
	address: '',
	taxReference: '',
	vatNumber: '',
	contractorName: '',
	contractorAddress: '',
	number: '',
	date: '',
	period: '',
	site: ''
};
