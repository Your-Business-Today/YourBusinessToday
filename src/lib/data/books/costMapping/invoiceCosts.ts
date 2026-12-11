import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '../money';
import { allocatedTotalOf } from './costAllocationRules';

/** A cost an invoice carries: the cost, from whom, for what, when, and the share of it mapped to this invoice. */
export type InvoiceCost = { expenseId: string; expenseDate: string; supplier: string; description: string; amount: number };

/** The costs mapped to an invoice and what they come to together. */
export type InvoiceCosts = { costs: InvoiceCost[]; total: number };

export const invoiceCostsOf = (costs: InvoiceCost[]): InvoiceCosts => ({ costs, total: allocatedTotalOf(costs) });

const costWords = (cost: InvoiceCost) => `- ${formatBritishDate(cost.expenseDate)}, ${cost.supplier}: ${cost.description}, ${formatPoundsAndPence(cost.amount)} (cost ${cost.expenseId})`;

/** The costs an invoice carries, as the connector answers them. */
export function describeInvoiceCosts(printedNumber: string, carried: InvoiceCosts): string {
	const { costs, total } = carried;
	if (costs.length === 0) return `No cost is mapped to ${printedNumber} yet; map_cost maps one.`;
	return [`${printedNumber} carries ${formatPoundsAndPence(total)} of costs:`, ...costs.map(costWords)].join('\n');
}
