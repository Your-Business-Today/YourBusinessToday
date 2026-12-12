import type { DocumentFact } from '$lib/data/books/invoiceDocument';
import { formatPoundsAndPence } from '$lib/data/books/money';
import type { FeeBasis, LeadQuoteLine } from '$lib/data/leadQuoteRules';
import { totalsOfQuote, type LeadQuoteTotals } from '$lib/data/leadQuoteTotals';
import type { MoneyWithVat } from '$lib/data/vat/lineVat';
import { noVat } from '$lib/data/vat/lineVatRates';

type AddedTotal = Exclude<keyof LeadQuoteTotals, 'dayRates'>;

/** Each total a quote adds up, the basis of the lines it adds, and how the customer reads it. */
const addedTotals: { total: AddedTotal; basis: FeeBasis; label: string }[] = [
	{ total: 'toBuild', basis: 'fixed', label: 'To build' },
	{ total: 'eachMonth', basis: 'monthly', label: 'Each month' },
	{ total: 'eachQuarter', basis: 'quarterly', label: 'Each quarter' },
	{ total: 'eachYear', basis: 'yearly', label: 'Each year' }
];

/**
 * The quote's totals as it prints them: one for each basis it has lines on, "To build" at least, each the total
 * before VAT, its VAT and the total with it when any line charges VAT.
 */
export function quoteTotalFactsOf(lines: LeadQuoteLine[]): DocumentFact[] {
	const totals = totalsOfQuote(lines);
	const isCharging = lines.some((line) => line.vatRate !== noVat);
	const bases = new Set(lines.map((line) => line.feeBasis));
	const shown = addedTotals.filter(({ total, basis }) => total === 'toBuild' || bases.has(basis));
	return shown.map(({ total, label }) => ({ label, value: moneyWords(totals[total], isCharging) }));
}

function moneyWords({ net, vat, gross }: MoneyWithVat, isCharging: boolean): string {
	if (!isCharging) return formatPoundsAndPence(net);
	return `${formatPoundsAndPence(net)} plus VAT ${formatPoundsAndPence(vat)}, ${formatPoundsAndPence(gross)} in all`;
}
