import { deductionAnswers, vatAnswers, type ChecklistAnswers } from '../checklistAnswers';
import { invoiceCisChoices, invoiceVatChoices, type InvoiceCis, type InvoiceVat } from './invoiceDraft';

/** The CIS rate and VAT an invoice starts with, read from the checklist answers until the person picks their own. */
export function invoiceTermsFromAnswers(answers: ChecklistAnswers): { cis: InvoiceCis; vat: InvoiceVat } {
	return { cis: cisFrom(answers), vat: answers.vat === vatAnswers.yes ? invoiceVatChoices.reverseCharge : invoiceVatChoices.none };
}

function cisFrom({ deduction }: ChecklistAnswers): InvoiceCis {
	if (deduction === deductionAnswers.gross) return invoiceCisChoices.gross;
	if (deduction === deductionAnswers.unregistered) return invoiceCisChoices.unregistered;
	return invoiceCisChoices.registered;
}
