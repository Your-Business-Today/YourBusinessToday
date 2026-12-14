import { isAnyLineCharged, lineTotalsOf, type ChargedLine } from '$lib/data/billing/billedLineVat';
import { everyReverseChargeRate, reverseChargePercents, type ReverseChargeRate } from '$lib/data/vat/lineVatRates';
import { vatOnNet } from '$lib/data/vat/lineVat';
import { reverseChargeRules } from '$lib/data/taxCalculator/vatRules';
import { everyVatRate, vatRatePercents, vatRates, type VatRate } from '$lib/data/vat/vatRates';
import type { DocumentFact } from './invoiceDocument';
import { formatPoundsAndPence } from './money';

/** The lines under one reverse charge rate: what they come to, and the VAT the customer pays HMRC on them. */
export type ReverseChargeVat = { vatRate: ReverseChargeRate; net: number; vat: number };

/** The lines charged at one rate: what they come to before VAT, and the VAT on them. */
export type VatAtRate = { vatRate: VatRate; net: number; vat: number };

const severalRates = 2;

/** The lines grouped by the rate they carry VAT at, in the order of the rates, a line carrying no VAT left out. */
export function vatByRateOf(lines: ChargedLine[]): VatAtRate[] {
	const groups = everyVatRate.map((vatRate) => ({ vatRate, ...lineTotalsOf(lines.filter((line) => line.vatRate === vatRate)) }));
	const charged = new Set(lines.map((line) => line.vatRate));
	return groups.filter((group) => charged.has(group.vatRate));
}

/**
 * "VAT at 20% on £1,000.00: £200.00" for each rate the invoice charges, with the VAT in all when it charges more than one,
 * and for lines under the construction reverse charge, the wording HMRC asks for and the VAT the customer pays it.
 */
export function vatByRateFactsOf(lines: ChargedLine[]): DocumentFact[] {
	const byRate = vatByRateOf(lines);
	const rateFacts = byRate.map(({ vatRate, net, vat }) => ({ label: `${vatAtRateWords(vatRate)} on ${formatPoundsAndPence(net)}`, value: formatPoundsAndPence(vat) }));
	const reverseFacts = reverseChargeFactsOf(lines);
	if (byRate.length < severalRates) return [...rateFacts, ...reverseFacts];
	const { vat } = lineTotalsOf(lines);
	return [...rateFacts, { label: 'VAT in all', value: formatPoundsAndPence(vat) }, ...reverseFacts];
}

/** For each reverse charge rate the lines carry: what they come to and the VAT the customer pays HMRC on them. */
export function reverseChargeVatOf(lines: ChargedLine[]): ReverseChargeVat[] {
	const groups = everyReverseChargeRate.map((vatRate) => ({ vatRate, net: lineTotalsOf(lines.filter((line) => line.vatRate === vatRate)).net }));
	const charged = new Set(lines.map((line) => line.vatRate));
	const held = groups.filter((group) => charged.has(group.vatRate));
	return held.map(({ vatRate, net }) => ({ vatRate, net, vat: vatOnNet(net, reverseChargePercents[vatRate]) }));
}

function reverseChargeFactsOf(lines: ChargedLine[]): DocumentFact[] {
	return reverseChargeVatOf(lines).map(({ vatRate, net, vat }) => ({
		label: `${reverseChargeRules.invoiceWording} VAT at ${reverseChargePercents[vatRate]}% on ${formatPoundsAndPence(net)}`,
		value: formatPoundsAndPence(vat)
	}));
}

/** Below the lines: the total, or, on an invoice that charges VAT, the total before VAT, the VAT at each rate and the total with it. */
export function invoiceTotalFactsOf(lines: ChargedLine[], total: number): DocumentFact[] {
	const totalAsPrinted = formatPoundsAndPence(total);
	if (!isAnyLineCharged(lines)) return [{ label: 'Total', value: totalAsPrinted }];
	const { net } = lineTotalsOf(lines);
	const beforeVat = { label: 'Total before VAT', value: formatPoundsAndPence(net) };
	const totalLabel = reverseChargeVatOf(lines).length > 0 ? 'Total to pay' : 'Total with VAT';
	return [beforeVat, ...vatByRateFactsOf(lines), { label: totalLabel, value: totalAsPrinted }];
}

function vatAtRateWords(vatRate: VatRate): string {
	if (vatRate === vatRates.exempt) return 'Exempt from VAT';
	return `VAT at ${vatRatePercents[vatRate]}%`;
}
