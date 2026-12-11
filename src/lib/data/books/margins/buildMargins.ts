import { sumMoney } from '../money';
import { marginOf, marginOfAll, shareOf, type CostCentreMargin, type CustomerMargin, type InvoiceMargin, type MarginReport } from './margins';

/** An invoice issued in the period, as the report reads it: its heading and what each line earned against which cost centre. */
export type InvoiceEarned = { invoiceId: string; printedNumber: string; customerId: string; customerName: string; issueDate: string; lines: { costCentreId: string | null; amount: number }[] };

/** What the report is built from: the invoices, the costs mapped to each, and each cost centre's name. */
export type MarginSources = { invoices: InvoiceEarned[]; costsByInvoice: Map<string, number>; costCentreNames: Map<string, string> };

export const noCostCentreName = 'No cost centre';

const byProfitAscending = (first: { grossProfit: number }, second: { grossProfit: number }) => first.grossProfit - second.grossProfit;

function invoiceMarginOf(invoice: InvoiceEarned, costsByInvoice: Map<string, number>): InvoiceMargin {
	const { invoiceId, printedNumber, customerId, customerName, issueDate, lines } = invoice;
	const revenue = sumMoney(lines.map((line) => line.amount));
	return { invoiceId, printedNumber, customerId, customerName, issueDate, ...marginOf(revenue, costsByInvoice.get(invoiceId) ?? 0) };
}

function customersOf(invoices: InvoiceMargin[]): CustomerMargin[] {
	const customerIds = [...new Set(invoices.map((invoice) => invoice.customerId))];
	return customerIds.map((customerId) => {
		const theirs = invoices.filter((invoice) => invoice.customerId === customerId);
		const [first] = theirs;
		return { customerId, customerName: first.customerName, invoiceCount: theirs.length, ...marginOfAll(theirs) };
	});
}

/** Each line's share of its invoice's costs, by the share of the invoice it earned. */
function centreSharesOf(invoice: InvoiceEarned, margin: InvoiceMargin) {
	return invoice.lines.map((line) => ({ costCentreId: line.costCentreId, revenue: line.amount, costs: shareOf(margin.costs, line.amount, margin.revenue) }));
}

function costCentresOf(sources: MarginSources, invoices: InvoiceMargin[]): CostCentreMargin[] {
	const shares = sources.invoices.flatMap((invoice, index) => centreSharesOf(invoice, invoices[index]));
	const centreIds = [...new Set(shares.map((share) => share.costCentreId))];
	return centreIds.map((costCentreId) => {
		const theirs = shares.filter((share) => share.costCentreId === costCentreId);
		const margin = marginOf(sumMoney(theirs.map((share) => share.revenue)), sumMoney(theirs.map((share) => share.costs)));
		const costCentreName = costCentreId === null ? noCostCentreName : (sources.costCentreNames.get(costCentreId) ?? costCentreId);
		return { costCentreId, costCentreName, ...margin };
	});
}

/** The period's margins by invoice, customer and cost centre, the least profitable first, and the whole period's. */
export function buildMargins(period: { start: string; end: string }, sources: MarginSources): MarginReport {
	const invoices = sources.invoices.map((invoice) => invoiceMarginOf(invoice, sources.costsByInvoice));
	return {
		...period,
		invoices: [...invoices].sort(byProfitAscending),
		customers: customersOf(invoices).sort(byProfitAscending),
		costCentres: costCentresOf(sources, invoices).sort(byProfitAscending),
		total: marginOfAll(invoices)
	};
}
