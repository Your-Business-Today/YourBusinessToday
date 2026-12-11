import { isUuid } from '$lib/data/isUuid';
import { validateMoney } from '../moneyColumn';
import { sumMoney } from '../money';

/** The most invoices one cost is apportioned across in one mapping. */
export const costAllocationLimits = { mostInvoices: 50 } as const;

/** One share of a cost as given: the invoice it is mapped to and the amount of the cost that invoice carries. */
export type AllocationInput = { invoiceId: string; amount: number };

export const costAllocationRefusals = {
	allocationsNotAList: 'allocations is a list of { invoiceId, amount }, empty to leave the cost unmapped.',
	tooManyInvoices: `allocations names at most ${costAllocationLimits.mostInvoices} invoices.`,
	invoiceNotAnId: 'invoiceId is an invoice by its id, as list_invoices gives it.',
	invoiceTwice: 'invoiceId: each invoice is named once; give its whole share on one line.',
	amountNothing: 'amount is above zero; leave an invoice out to map none of the cost to it.'
} as const;

/** The refusal for one share, or the share as given. */
function readAllocation(candidate: unknown): AllocationInput | string {
	const { invoiceId, amount } = (candidate ?? {}) as Record<string, unknown>;
	const id = String(invoiceId ?? '');
	if (!isUuid(id)) return costAllocationRefusals.invoiceNotAnId;
	const pounds = validateMoney('amount', amount);
	if (typeof pounds === 'string') return pounds;
	if (pounds === 0) return costAllocationRefusals.amountNothing;
	return { invoiceId: id, amount: pounds };
}

/** Every share as given, each checked against its column, or the first refusal naming the field. */
export function readAllocations(candidate: unknown): AllocationInput[] | string {
	if (!Array.isArray(candidate)) return costAllocationRefusals.allocationsNotAList;
	if (candidate.length > costAllocationLimits.mostInvoices) return costAllocationRefusals.tooManyInvoices;
	const read = candidate.map(readAllocation);
	const refusal = read.find((allocation) => typeof allocation === 'string');
	if (refusal !== undefined) return refusal as string;
	const allocations = read as AllocationInput[];
	const isEachInvoiceOnce = new Set(allocations.map((allocation) => allocation.invoiceId)).size === allocations.length;
	return isEachInvoiceOnce ? allocations : costAllocationRefusals.invoiceTwice;
}

/** What the shares come to together. */
export const allocatedTotalOf = (allocations: { amount: number }[]) => sumMoney(allocations.map((allocation) => allocation.amount));

/** The refusal when the shares come to more than the cost, or null when they fit within it. */
export function beyondTheCostRefusal(allocations: AllocationInput[], costAmount: number): string | null {
	const total = allocatedTotalOf(allocations);
	if (total <= costAmount) return null;
	return `amount: the shares come to ${total}, beyond the cost's ${costAmount}; a cost is mapped to at most its amount.`;
}
