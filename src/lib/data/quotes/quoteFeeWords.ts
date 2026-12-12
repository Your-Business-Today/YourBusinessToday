import { formatPoundsAndPence } from '$lib/data/books/money';
import { feeBasisLabels, type LeadQuoteLine } from '$lib/data/leadQuoteRules';
import { lineVatRateShortWords, noVat } from '$lib/data/vat/lineVatRates';
import type { QuoteLinePrice } from './quoteLinePrice';

const nothing = 0;

/** A line's fee as the customer reads it: "3 × £650.00 less 10%: £1,755.00 a month, plus VAT at 20%", or its note alone when unpriced. */
export function quoteFeeWords(line: LeadQuoteLine): string {
	if (line.feeAmount === null) return line.feeNote;
	const basis = line.feeBasis === 'fixed' ? '' : ` ${feeBasisLabels[line.feeBasis]}`;
	const note = line.feeNote === '' ? '' : ` (${line.feeNote})`;
	const fee = `${formatPoundsAndPence(line.feeAmount)}${basis}`;
	return `${priceWords(line.price)}${fee}${vatWords(line)}${note}`;
}

function priceWords(price: QuoteLinePrice | null): string {
	if (price === null) return '';
	const { quantity, unitPrice, discountPercent } = price;
	const discount = discountPercent === nothing ? '' : ` less ${discountPercent}%`;
	return `${quantity} × ${formatPoundsAndPence(unitPrice)}${discount}: `;
}

function vatWords(line: LeadQuoteLine): string {
	if (line.vatRate === noVat) return '';
	return `, plus VAT at ${lineVatRateShortWords[line.vatRate]}`;
}
