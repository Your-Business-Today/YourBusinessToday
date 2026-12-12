import type { FeeBasis, LeadQuoteLine } from '$lib/data/leadQuoteRules';
import { totalsWithVat, withVat, type MoneyWithVat } from '$lib/data/vat/lineVat';

/**
 * What a quote comes to, before VAT, its VAT and with it: the one-off fees added, the fees of each month, quarter and
 * year added, and the day rates listed, never added.
 */
export type LeadQuoteTotals = {
	toBuild: MoneyWithVat;
	eachMonth: MoneyWithVat;
	eachQuarter: MoneyWithVat;
	eachYear: MoneyWithVat;
	dayRates: LeadQuoteLine[];
};

export function totalsOfQuote(lines: LeadQuoteLine[]): LeadQuoteTotals {
	return {
		toBuild: totalOfBasis(lines, 'fixed'),
		eachMonth: totalOfBasis(lines, 'monthly'),
		eachQuarter: totalOfBasis(lines, 'quarterly'),
		eachYear: totalOfBasis(lines, 'yearly'),
		dayRates: pricedLinesOfBasis(lines, 'daily')
	};
}

/** What one line's fee comes to with its VAT, or nothing for a line not priced yet. */
export function moneyOfQuoteLine({ feeAmount, vatPercent }: LeadQuoteLine): MoneyWithVat {
	return withVat(feeAmount ?? 0, vatPercent);
}

function totalOfBasis(lines: LeadQuoteLine[], basis: FeeBasis): MoneyWithVat {
	return totalsWithVat(pricedLinesOfBasis(lines, basis).map(moneyOfQuoteLine));
}

function pricedLinesOfBasis(lines: LeadQuoteLine[], basis: FeeBasis): LeadQuoteLine[] {
	return lines.filter((line) => line.feeBasis === basis && line.feeAmount !== null);
}
