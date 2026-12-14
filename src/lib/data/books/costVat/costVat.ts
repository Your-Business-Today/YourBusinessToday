import { fromPence, toPence } from '../money';
import type { LineVatRate } from '$lib/data/vat/lineVatRates';
import { noVat } from '$lib/data/vat/lineVatRates';

/** The VAT a cost carries: the rate on the supplier's bill, the percentage that rate stood at, and the VAT within its amount. */
export type CostVat = { vatRate: LineVatRate; vatPercent: number; vatAmount: number };

/** A cost with no VAT on it: from a supplier not registered, outside the scope of VAT, or kept by books not registered. */
export const noCostVat: CostVat = { vatRate: noVat, vatPercent: 0, vatAmount: 0 };

const wholePercent = 100;

/** The VAT within an amount that already includes it, at that percentage, to the nearest penny: £120 at 20% holds £20. */
export function vatWithinGross(gross: number, vatPercent: number): number {
	const grossPence = toPence(gross);
	return fromPence(Math.round((grossPence * vatPercent) / (wholePercent + vatPercent)));
}
