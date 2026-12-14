import { reverseChargeVatOf } from '$lib/data/books/invoiceVatTotals';
import { formatPoundsAndPence } from '$lib/data/books/money';
import { isReverseCharge, lineVatRateWords, noVat } from '$lib/data/vat/lineVatRates';
import type { InvoiceInFull } from '$lib/server/books/invoices';
import type { InvoiceLine } from '$lib/server/books/invoiceRecord';

/** A line's VAT after its workings, or nothing for a line that carries none. */
export function describeLineVat(line: InvoiceLine): string {
	if (line.vatRate === noVat) return '';
	if (isReverseCharge(line.vatRate)) return `, no VAT charged (${lineVatRateWords[line.vatRate]})`;
	return `, VAT ${formatPoundsAndPence(line.vat)} (${lineVatRateWords[line.vatRate]})`;
}

/** The invoice's total before VAT and its VAT, when any line carries VAT. */
export function describeVatTotals(invoice: InvoiceInFull): string[] {
	const isAnyLineCharged = invoice.lines.some((line) => line.vatRate !== noVat);
	if (!isAnyLineCharged) return [];
	const reverseCharged = reverseChargeVatOf(invoice.lines).map(
		({ vat }) => `Reverse charge: the customer pays HMRC ${formatPoundsAndPence(vat)} of VAT, which this invoice does not charge`
	);
	return [`Before VAT ${formatPoundsAndPence(invoice.net)}, VAT ${formatPoundsAndPence(invoice.vat)}`, ...reverseCharged];
}
