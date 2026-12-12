import type { InvoiceHeading } from '../invoiceDraftRules';
import type { InvoiceLineInput } from '../invoiceLineRules';
import type { BillingLineDraft } from '../billingLineDraft';

/** A draft invoice as its change form starts: the heading as kept and each line with every figure as text, ready to type over. */
export type DraftInvoiceValues = InvoiceHeading & { lines: BillingLineDraft[] };

const noCostCentre = '';

/** The line as the form holds it, its figures written out and no cost centre as an empty choice. */
function lineDraftOf(line: InvoiceLineInput): BillingLineDraft {
	const { description, incomeAccountId, vatRate } = line;
	return { description, quantity: String(line.quantity), unitPrice: String(line.unitPrice), incomeAccountId, costCentreId: line.costCentreId ?? noCostCentre, vatRate };
}

/** The draft's heading and lines as its change form starts with them. */
export function draftInvoiceValuesOf(draft: InvoiceHeading & { lines: InvoiceLineInput[] }): DraftInvoiceValues {
	const { customerId, issueDate, dueDate, reference, notes } = draft;
	return { customerId, issueDate, dueDate, reference, notes, lines: draft.lines.map(lineDraftOf) };
}
