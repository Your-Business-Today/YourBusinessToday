import { isAnyLineCharged, lineTotalsOf, type ChargedLine } from '$lib/data/billing/billedLineVat';
import { everyVatRate, vatRatePercents, vatRates, type VatRate } from '$lib/data/vat/vatRates';
import type { DocumentFact } from './invoiceDocument';
import { formatPoundsAndPence } from './money';

/** The lines charged at one rate: what they come to before VAT, and the VAT on them. */
export type VatAtRate = { vatRate: VatRate; net: number; vat: number };

const severalRates = 2;

/** The lines grouped by the rate they carry VAT at, in the order of the rates, a line carrying no VAT left out. */
export function vatByRateOf(lines: ChargedLine[]): VatAtRate[] {
	const groups = everyVatRate.map((vatRate) => ({ vatRate, ...lineTotalsOf(lines.filter((line) => line.vatRate === vatRate)) }));
	const charged = new Set(lines.map((line) => line.vatRate));
	return groups.filter((group) => charged.has(group.vatRate));
}

/** "VAT at 20% on £1,000.00: £200.00" for each rate the invoice charges, with the VAT in all when it charges more than one. */
export function vatByRateFactsOf(lines: ChargedLine[]): DocumentFact[] {
	const byRate = vatByRateOf(lines);
	const rateFacts = byRate.map(({ vatRate, net, vat }) => ({ label: `${vatAtRateWords(vatRate)} on ${formatPoundsAndPence(net)}`, value: formatPoundsAndPence(vat) }));
	if (byRate.length < severalRates) return rateFacts;
	const { vat } = lineTotalsOf(lines);
	return [...rateFacts, { label: 'VAT in all', value: formatPoundsAndPence(vat) }];
}

/** Below the lines: the total, or, on an invoice that charges VAT, the total before VAT, the VAT at each rate and the total with it. */
export function invoiceTotalFactsOf(lines: ChargedLine[], total: number): DocumentFact[] {
	const totalAsPrinted = formatPoundsAndPence(total);
	if (!isAnyLineCharged(lines)) return [{ label: 'Total', value: totalAsPrinted }];
	const { net } = lineTotalsOf(lines);
	const beforeVat = { label: 'Total before VAT', value: formatPoundsAndPence(net) };
	return [beforeVat, ...vatByRateFactsOf(lines), { label: 'Total with VAT', value: totalAsPrinted }];
}

function vatAtRateWords(vatRate: VatRate): string {
	if (vatRate === vatRates.exempt) return 'Exempt from VAT';
	return `VAT at ${vatRatePercents[vatRate]}%`;
}
