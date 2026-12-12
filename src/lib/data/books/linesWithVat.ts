import { totalsWithVat, withVat, type MoneyWithVat } from '$lib/data/vat/lineVat';
import { invoiceLineTotal } from './customerBalance';

/** The figures of a line that say what it comes to. */
export type PricedLine = { quantity: number; unitPrice: number; vatPercent: number };

/** What one line comes to: quantity times unit price, its VAT, and both together. */
export function moneyOfLine({ quantity, unitPrice, vatPercent }: PricedLine): MoneyWithVat {
	return withVat(invoiceLineTotal(quantity, unitPrice), vatPercent);
}

/** What lines come to together, VAT and all: what an invoice raised from them is owed. */
export function moneyOfLines(lines: PricedLine[]): MoneyWithVat {
	return totalsWithVat(lines.map(moneyOfLine));
}
