import { validateRecordId } from '$lib/data/isUuid';
import { fromPence, toPence } from '$lib/data/books/money';
import { trimmedText } from '$lib/data/trimmedText';
import { leadQuoteLimits } from '$lib/data/leadQuoteRules';
import type { QuoteLinePrice } from '$lib/data/quotes/quoteLinePrice';

const { largestFeeAmount, largestQuantity, largestDiscountPercent } = leadQuoteLimits;
const nothing = 0;

export const quoteLinePriceRefusals = {
	quantity: `The quantity is more than 0 and at most ${largestQuantity}, to at most two places, such as 3 or 1.5.`,
	unitPrice: `The unitPrice is pounds from 0 to ${largestFeeAmount}, to at most two places, such as 650.`,
	discountPercent: `The discountPercent is from 0 to ${largestDiscountPercent}, to at most two places; leave it out for none.`
} as const;

/** Whether the line was given a price to work its fee out from, rather than a fee alone. */
export function isPricedLine(input: Record<string, unknown>): boolean {
	return !isLeftOut(input.quantity) || !isLeftOut(input.unitPrice);
}

/** The line's price, each figure checked against its column, or the sentence naming the one that does not fit. */
export function validateQuoteLinePrice(input: Record<string, unknown>): QuoteLinePrice | string {
	const quantity = readHundredths(input.quantity, largestQuantity);
	if (quantity === null || quantity <= nothing) return quoteLinePriceRefusals.quantity;
	const unitPrice = readHundredths(input.unitPrice, largestFeeAmount);
	if (unitPrice === null) return quoteLinePriceRefusals.unitPrice;
	const discountPercent = isLeftOut(input.discountPercent) ? nothing : readHundredths(input.discountPercent, largestDiscountPercent);
	if (discountPercent === null) return quoteLinePriceRefusals.discountPercent;
	const incomeAccountId = readOptionalId('incomeAccountId', input.incomeAccountId);
	if (incomeAccountId instanceof Error) return incomeAccountId.message;
	const costCentreId = readOptionalId('costCentreId', input.costCentreId);
	if (costCentreId instanceof Error) return costCentreId.message;
	return { quantity, unitPrice, discountPercent, incomeAccountId, costCentreId };
}

/** A figure from 0 to the largest, to at most two places, or null when it is not one. */
function readHundredths(given: unknown, largest: number): number | null {
	const figure = typeof given === 'string' && given.trim() !== '' ? Number(given) : given;
	if (typeof figure !== 'number' || !Number.isFinite(figure)) return null;
	const isWholeHundredths = fromPence(toPence(figure)) === figure;
	const isInRange = figure >= nothing && figure <= largest;
	return isWholeHundredths && isInRange ? figure : null;
}

function readOptionalId(name: string, given: unknown): string | null | Error {
	const id = trimmedText(given);
	if (id === '') return null;
	const refusal = validateRecordId(name, id);
	return refusal === null ? id : new Error(refusal);
}

function isLeftOut(given: unknown): boolean {
	return given === undefined || given === null || given === '';
}
