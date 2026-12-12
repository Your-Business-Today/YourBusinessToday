import { sumMoney } from '$lib/data/books/money';
import { noVat } from '$lib/data/vat/lineVatRates';
import type { BilledLine } from './billedInvoice';

/** What a line comes to before VAT, the rate it carries VAT at, and its VAT. */
export type ChargedLine = Pick<BilledLine, 'amount' | 'vatRate' | 'vat'>;

/** Whether any line of the invoice carries VAT, so it shows its VAT line by line and in its totals. */
export function isAnyLineCharged(lines: ChargedLine[]): boolean {
	return lines.some((line) => line.vatRate !== noVat);
}

/** What the lines come to before VAT, and their VAT, as the invoice's totals show them. */
export function lineTotalsOf(lines: ChargedLine[]): { net: number; vat: number } {
	return { net: sumMoney(lines.map(({ amount }) => amount)), vat: sumMoney(lines.map(({ vat }) => vat)) };
}
