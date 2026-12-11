import { differenceOf, roundToPence, sumMoney } from '../money';

const wholePercent = 100;
const percentPlaces = 1;

/** What was earned, what it cost, the gross profit and the margin on what was earned (none when nothing was earned). */
export type MarginLine = { revenue: number; costs: number; grossProfit: number; marginPercent: number | null };

/** The margin on money earned and the costs mapped to it. */
export function marginOf(revenue: number, costs: number): MarginLine {
	const grossProfit = differenceOf(revenue, costs);
	const marginPercent = revenue === 0 ? null : Number(((grossProfit / revenue) * wholePercent).toFixed(percentPlaces));
	return { revenue, costs, grossProfit, marginPercent };
}

/** The margin of several lines together. */
export function marginOfAll(lines: MarginLine[]): MarginLine {
	return marginOf(sumMoney(lines.map((line) => line.revenue)), sumMoney(lines.map((line) => line.costs)));
}

/** An invoice's margin: its number, whose, when it was issued, what it earned and the costs mapped to it. */
export type InvoiceMargin = MarginLine & { invoiceId: string; printedNumber: string; customerId: string; customerName: string; issueDate: string };

/** A customer's margin over the invoices issued to them in the period. */
export type CustomerMargin = MarginLine & { customerId: string; customerName: string; invoiceCount: number };

/** A cost centre's margin: the invoice lines kept against it, and the costs of those invoices in the same share. */
export type CostCentreMargin = MarginLine & { costCentreId: string | null; costCentreName: string };

/** The margins for a period, by invoice, customer and cost centre, with the whole period's. */
export type MarginReport = { start: string; end: string; invoices: InvoiceMargin[]; customers: CustomerMargin[]; costCentres: CostCentreMargin[]; total: MarginLine };

/** A share of an amount, in the proportion given, to the penny. */
export const shareOf = (amount: number, part: number, whole: number) => (whole === 0 ? 0 : roundToPence((amount * part) / whole));
