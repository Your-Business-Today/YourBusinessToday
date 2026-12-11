import { differenceOf } from '../money';
import { allocatedTotalOf } from './costAllocationRules';

/** A share of a cost as it is kept: the invoice, by its number and customer, and the amount it carries. */
export type CostAllocation = { invoiceId: string; printedNumber: string; customerName: string; amount: number };

/** An invoice a cost may be mapped to: its number as printed, whose, when it was issued and what it comes to. */
export type InvoiceToMap = { invoiceId: string; printedNumber: string; customerName: string; issueDate: string; total: number };

/** Where a cost stands: not mapped at all, mapped in part, or mapped in full. */
export const mappingStandings = ['unmapped', 'part', 'mapped'] as const;
export type MappingStanding = (typeof mappingStandings)[number];

export const mappingStandingLabels: Record<MappingStanding, string> = { unmapped: 'Not mapped', part: 'Mapped in part', mapped: 'Mapped' };

/** A cost with the invoices it is mapped to, what they carry together, what is left and where it stands. */
export type CostMapping = {
	expenseId: string;
	expenseDate: string;
	supplier: string;
	description: string;
	amount: number;
	allocations: CostAllocation[];
	allocated: number;
	unallocated: number;
	standing: MappingStanding;
};

function standingOf(allocated: number, unallocated: number): MappingStanding {
	if (allocated === 0) return 'unmapped';
	if (unallocated > 0) return 'part';
	return 'mapped';
}

/** The cost as it is mapped. */
export function costMappingOf(cost: { expenseId: string; expenseDate: string; supplier: string; description: string; amount: number }, allocations: CostAllocation[]): CostMapping {
	const allocated = allocatedTotalOf(allocations);
	const unallocated = differenceOf(cost.amount, allocated);
	return { ...cost, allocations, allocated, unallocated, standing: standingOf(allocated, unallocated) };
}

/** The costs still to map: any part of them not yet carried by an invoice, oldest first. */
export function costsToMapOf(mappings: CostMapping[]): CostMapping[] {
	return mappings.filter((mapping) => mapping.unallocated > 0).sort((first, second) => first.expenseDate.localeCompare(second.expenseDate));
}
