import { vatRatePercents, vatRates, vatRateWords, type VatRate } from './vatRates';

/** A line that carries no VAT at all: every line of an organisation not registered, or a sale outside the scope of VAT. */
export const noVat = 'none';

/**
 * The construction industry's domestic reverse charge (VAT Act 1994 section 55A): the seller charges no VAT, and the
 * customer pays it to HMRC themselves, at the standard or the reduced rate.
 */
export const reverseChargeRates = { standard: 'reverse_standard', reduced: 'reverse_reduced' } as const;

export type ReverseChargeRate = (typeof reverseChargeRates)[keyof typeof reverseChargeRates];

export const everyReverseChargeRate: ReverseChargeRate[] = Object.values(reverseChargeRates);

/** The rate one invoice or schedule line, or one supplier's bill, carries VAT at. */
export type LineVatRate = VatRate | typeof noVat | ReverseChargeRate;

/** The rates any line can carry, a quote's included. */
export const everyLineVatRate: LineVatRate[] = [...Object.values(vatRates), noVat];

/** The rates a line in the books, or a supplier's bill, can carry: every line's, and the construction reverse charge. */
export const everyBooksVatRate: LineVatRate[] = [...everyLineVatRate, ...everyReverseChargeRate];

/** The percentage of VAT each rate charges on the line itself: none under the reverse charge, where the customer pays it. */
export const lineVatRatePercents: Record<LineVatRate, number> = {
	...vatRatePercents,
	[noVat]: 0,
	[reverseChargeRates.standard]: 0,
	[reverseChargeRates.reduced]: 0
};

/** The percentage the customer pays HMRC under each reverse charge rate. */
export const reverseChargePercents: Record<ReverseChargeRate, number> = {
	[reverseChargeRates.standard]: vatRatePercents.standard,
	[reverseChargeRates.reduced]: vatRatePercents.reduced
};

export function isReverseCharge(rate: LineVatRate): rate is ReverseChargeRate {
	return everyReverseChargeRate.includes(rate as ReverseChargeRate);
}

export const lineVatRateWords: Record<LineVatRate, string> = {
	...vatRateWords,
	[noVat]: 'No VAT',
	[reverseChargeRates.standard]: 'Reverse charge (construction), 20%',
	[reverseChargeRates.reduced]: 'Reverse charge (construction), 5%'
};

/** Each rate as short as a line's choice of rate can show it. */
export const lineVatRateShortWords: Record<LineVatRate, string> = {
	standard: '20%',
	reduced: '5%',
	zero: '0%',
	exempt: 'Exempt',
	[noVat]: 'No VAT',
	[reverseChargeRates.standard]: 'RC 20%',
	[reverseChargeRates.reduced]: 'RC 5%'
};
