import { vatRatePercents, vatRates, vatRateWords, type VatRate } from './vatRates';

/** A line that carries no VAT at all: every line of an organisation not registered, or a sale outside the scope of VAT. */
export const noVat = 'none';

/** The rate one invoice or schedule line carries VAT at. */
export type LineVatRate = VatRate | typeof noVat;

export const everyLineVatRate: LineVatRate[] = [...Object.values(vatRates), noVat];

export const lineVatRatePercents: Record<LineVatRate, number> = { ...vatRatePercents, [noVat]: 0 };

export const lineVatRateWords: Record<LineVatRate, string> = { ...vatRateWords, [noVat]: 'No VAT' };

/** Each rate as short as a line's choice of rate can show it. */
export const lineVatRateShortWords: Record<LineVatRate, string> = { standard: '20%', reduced: '5%', zero: '0%', exempt: 'Exempt', [noVat]: 'No VAT' };
