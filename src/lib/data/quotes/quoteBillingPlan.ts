import { BillingFrequencies, type BillingFrequency } from '$lib/data/books/billingSchedule';
import { formatPoundsAndPence } from '$lib/data/books/money';
import type { LeadQuoteLine } from '$lib/data/leadQuoteRules';
import { feeOfPrice, type QuoteLinePrice } from './quoteLinePrice';

/** One line as the Books are given it: what the invoice validator checks, in its own field names. */
export type BilledQuoteLine = Record<string, unknown> & { description: string };

/** The lines one billing schedule raises, every period of its frequency. */
export type QuoteSchedulePlan = { frequency: BillingFrequency; lines: BilledQuoteLine[] };

/**
 * What an accepted quote raises: an invoice of its one-off lines, a schedule for each period its repeating lines are
 * charged, the lines nothing raises (day rates and stages not priced) and the priced lines that name no income account.
 */
export type QuoteBillingPlan = {
	invoiceLines: BilledQuoteLine[];
	schedules: QuoteSchedulePlan[];
	notRaised: string[];
	needingAccount: string[];
};

const scheduleFrequencies: BillingFrequency[] = [BillingFrequencies.monthly, BillingFrequencies.quarterly, BillingFrequencies.yearly];
const oneOff = 'fixed';
const noDiscount = 0;

function billedLineOf(line: LeadQuoteLine, price: QuoteLinePrice, incomeAccountId: string): BilledQuoteLine {
	const { quantity, unitPrice, discountPercent, costCentreId } = price;
	const { name, vatRate } = line;
	const charged = { incomeAccountId, costCentreId, vatRate };
	if (discountPercent === noDiscount) return { description: name, quantity, unitPrice, ...charged };
	const description = `${name} (${quantity} × ${formatPoundsAndPence(unitPrice)} less ${discountPercent}%)`;
	return { description, quantity: 1, unitPrice: feeOfPrice(price), ...charged };
}

function isRaised(line: LeadQuoteLine): boolean {
	const { price, feeBasis } = line;
	return price !== null && (feeBasis === oneOff || scheduleFrequencies.includes(feeBasis as BillingFrequency));
}

/** The plan for an accepted quote's lines; a line naming no income account takes the one given, when one is. */
export function quoteBillingPlanOf(lines: LeadQuoteLine[], fallbackIncomeAccountId: string | null): QuoteBillingPlan {
	const raised = lines.filter(isRaised);
	const notRaised = lines.filter((line) => !isRaised(line)).map(({ name }) => name);
	const accountOf = ({ price }: LeadQuoteLine) => (price === null ? null : (price.incomeAccountId ?? fallbackIncomeAccountId));
	const needingAccount = raised.filter((line) => accountOf(line) === null).map(({ name }) => name);
	if (needingAccount.length > 0) return { invoiceLines: [], schedules: [], notRaised, needingAccount };
	const billed = (line: LeadQuoteLine) => billedLineOf(line, line.price as QuoteLinePrice, accountOf(line) as string);
	const linesOfBasis = (basis: string) => raised.filter(({ feeBasis }) => feeBasis === basis).map(billed);
	const schedules = scheduleFrequencies.map((frequency) => ({ frequency, lines: linesOfBasis(frequency) }));
	const schedulesWithLines = schedules.filter(({ lines: scheduled }) => scheduled.length > 0);
	return { invoiceLines: linesOfBasis(oneOff), schedules: schedulesWithLines, notRaised, needingAccount };
}

/** Whether the plan raises anything at all. */
export function isAnythingRaised({ invoiceLines, schedules }: QuoteBillingPlan): boolean {
	return invoiceLines.length > 0 || schedules.length > 0;
}
