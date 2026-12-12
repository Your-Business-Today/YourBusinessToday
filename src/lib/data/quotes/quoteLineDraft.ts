import type { BillingChoice } from '$lib/data/books/organisationBilling';
import type { FeeBasis, LeadQuoteLine } from '$lib/data/leadQuoteRules';
import type { LineVatChoice } from '$lib/data/vat/lineVatChoice';
import type { LineVatRate } from '$lib/data/vat/lineVatRates';

/** What the quote form offers each line: the income accounts and cost centres of the seller's books, and its VAT. */
export type QuoteChoices = { incomeAccounts: BillingChoice[]; costCentres: BillingChoice[]; vat: LineVatChoice };

/** One line of the quote form as the person is typing it, every figure still as typed. */
export type QuoteLineDraft = {
	name: string;
	delivers: string;
	timing: string;
	feeBasis: FeeBasis;
	quantity: string;
	unitPrice: string;
	discountPercent: string;
	incomeAccountId: string;
	costCentreId: string;
	vatRate: LineVatRate;
	feeNote: string;
};

const oneOff: FeeBasis = 'fixed';
const firstChoice = 0;
const one = '1';

/** A new line: one of nothing yet, charged once, to the first income account, at the organisation's default VAT. */
export function blankQuoteLineDraft(choices: QuoteChoices): QuoteLineDraft {
	const { incomeAccounts, vat } = choices;
	const incomeAccountId = incomeAccounts.at(firstChoice)?.id ?? '';
	const blank = { name: '', delivers: '', timing: '', unitPrice: '', discountPercent: '', costCentreId: '', feeNote: '' };
	return { ...blank, feeBasis: oneOff, quantity: one, incomeAccountId, vatRate: vat.defaultRate };
}

/** A line already filed, ready to carry forward into the next version; a fee filed alone becomes one of it. */
export function draftOfQuoteLine(line: LeadQuoteLine): QuoteLineDraft {
	const { name, delivers, timing, feeBasis, feeAmount, feeNote, vatRate, price } = line;
	const textOf = (figure: number | null | undefined) => (figure === null || figure === undefined ? '' : String(figure));
	const quantity = price === null ? (feeAmount === null ? '' : one) : String(price.quantity);
	const unitPrice = price === null ? textOf(feeAmount) : String(price.unitPrice);
	const discountPercent = price === null || price.discountPercent === 0 ? '' : String(price.discountPercent);
	const accounts = { incomeAccountId: price?.incomeAccountId ?? '', costCentreId: price?.costCentreId ?? '' };
	return { name, delivers, timing, feeBasis, quantity, unitPrice, discountPercent, ...accounts, vatRate, feeNote };
}

/** The line as the command reads it: a figure left blank is left out, so a line with no price files its note alone. */
export function quoteLineInputOf(draft: QuoteLineDraft, vat: LineVatChoice): Record<string, unknown> {
	const entries = Object.entries(draft).filter(([, value]) => value !== '');
	const input: Record<string, unknown> = Object.fromEntries(entries);
	if (!vat.isVatRegistered) delete input.vatRate;
	return input;
}
