import { fromPence, sumMoney, toPence } from '$lib/data/books/money';
import type { LineVatRate } from './lineVatRates';

/** The VAT a line is charged: its rate, and the percentage that rate stood at when the line was written. */
export type VatCharged = { vatRate: LineVatRate; vatPercent: number };

/** What a line, or a whole invoice, comes to: before VAT, the VAT, and the two together. */
export type MoneyWithVat = { net: number; vat: number; gross: number };

const wholePercent = 100;

/** The VAT on an amount before VAT, worked line by line in whole pence and rounded to the nearest penny. */
export function vatOnNet(net: number, vatPercent: number): number {
	return fromPence(Math.round((toPence(net) * vatPercent) / wholePercent));
}

/** What an amount before VAT comes to once its VAT is added. */
export function withVat(net: number, vatPercent: number): MoneyWithVat {
	const vat = vatOnNet(net, vatPercent);
	return { net, vat, gross: sumMoney([net, vat]) };
}

/** What lines come to together: the one rule that gives an invoice's net, VAT and gross totals. */
export function totalsWithVat(lines: MoneyWithVat[]): MoneyWithVat {
	return {
		net: sumMoney(lines.map(({ net }) => net)),
		vat: sumMoney(lines.map(({ vat }) => vat)),
		gross: sumMoney(lines.map(({ gross }) => gross))
	};
}
