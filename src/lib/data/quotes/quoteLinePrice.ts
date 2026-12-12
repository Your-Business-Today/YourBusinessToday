import { fromPence, toPence } from '$lib/data/books/money';

/** Where a priced line's fee comes from, and the accounts an invoice raised from it posts to. */
export type QuoteLinePrice = {
	quantity: number;
	unitPrice: number;
	discountPercent: number;
	incomeAccountId: string | null;
	costCentreId: string | null;
};

const wholePercent = 100;

/** What a priced line comes to before VAT: quantity times unit price, less its discount, to the nearest penny. */
export function feeOfPrice({ quantity, unitPrice, discountPercent }: QuoteLinePrice): number {
	const quantityInHundredths = toPence(quantity);
	const keptShare = wholePercent - discountPercent;
	const pence = (quantityInHundredths * toPence(unitPrice) * keptShare) / (wholePercent * wholePercent);
	return fromPence(Math.round(pence));
}
