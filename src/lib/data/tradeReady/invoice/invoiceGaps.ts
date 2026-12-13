import { invoiceVatChoices, type InvoiceDraft } from './invoiceDraft';

export type InvoiceField = 'name' | 'address' | 'contractorName' | 'contractorAddress' | 'number' | 'date' | 'period' | 'amount' | 'vatNumber';

const alwaysNeeded: (keyof InvoiceDraft & InvoiceField)[] = ['name', 'address', 'contractorName', 'contractorAddress', 'number', 'date', 'period'];

/** What an invoice still lacks before it has everything HMRC expects on one. */
export function missingFrom(draft: InvoiceDraft, net: number): InvoiceField[] {
	const missingDetails = alwaysNeeded.filter((field) => draft[field].trim() === '');
	const missingAmount: InvoiceField[] = net > 0 ? [] : ['amount'];
	const needsVatNumber = draft.vat !== invoiceVatChoices.none && draft.vatNumber.trim() === '';
	const missingVatNumber: InvoiceField[] = needsVatNumber ? ['vatNumber'] : [];
	return [...missingDetails, ...missingAmount, ...missingVatNumber];
}
