/** The rates a line can carry VAT at: the standard, reduced and zero rates, or exempt from VAT. */
export const vatRates = { standard: 'standard', reduced: 'reduced', zero: 'zero', exempt: 'exempt' } as const;

export type VatRate = (typeof vatRates)[keyof typeof vatRates];

export const everyVatRate: VatRate[] = Object.values(vatRates);

/** Each rate's percentage in the UK, as HMRC sets it. */
export const vatRatePercents: Record<VatRate, number> = { standard: 20, reduced: 5, zero: 0, exempt: 0 };

/** How a person reads each rate. */
export const vatRateWords: Record<VatRate, string> = {
	standard: 'Standard rate, 20%',
	reduced: 'Reduced rate, 5%',
	zero: 'Zero rate, 0%',
	exempt: 'Exempt from VAT'
};
