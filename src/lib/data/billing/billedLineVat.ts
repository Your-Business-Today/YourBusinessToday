import { sumMoney } from '$lib/data/books/money';
import { noVat } from '$lib/data/vat/lineVatRates';
import type { BilledLine } from './billedInvoice';

/** Whether any line of the invoice carries VAT, so it shows its VAT line by line and in its totals. */
export function isAnyLineCharged(lines: BilledLine[]): boolean {
	return lines.some((line) => line.vatRate !== noVat);
}

/** What the lines come to before VAT, and their VAT, as the invoice's totals show them. */
export function lineTotalsOf(lines: BilledLine[]): { net: number; vat: number } {
	return { net: sumMoney(lines.map(({ amount }) => amount)), vat: sumMoney(lines.map(({ vat }) => vat)) };
}
