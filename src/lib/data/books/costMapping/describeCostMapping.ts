import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '../money';
import { mappingStandingLabels, type CostAllocation, type CostMapping } from './costMapping';

const allocationWords = (allocation: CostAllocation) =>
	`  - ${allocation.printedNumber} (${allocation.customerName}, invoice ${allocation.invoiceId}): ${formatPoundsAndPence(allocation.amount)}`;

/** A cost in one line: when, from whom, for what, how much, how much is mapped and where it stands. */
export function costLineWords(mapping: CostMapping): string {
	const { expenseDate, supplier, description, amount, allocated, standing, expenseId } = mapping;
	return `- ${formatBritishDate(expenseDate)}, ${supplier}: ${description}, ${formatPoundsAndPence(amount)}; ${formatPoundsAndPence(allocated)} mapped, ${mappingStandingLabels[standing].toLowerCase()} (cost ${expenseId})`;
}

/** One cost and every invoice it is mapped to, as the connector answers it. */
export function describeCostMapping(mapping: CostMapping): string {
	const { unallocated, allocations } = mapping;
	const left = `${formatPoundsAndPence(unallocated)} is not mapped to any invoice.`;
	const shares = allocations.length === 0 ? ['It is not mapped to any invoice yet.'] : allocations.map(allocationWords);
	return [costLineWords(mapping), ...shares, left].join('\n');
}

/** The costs not yet fully mapped, as the connector answers them. */
export function describeCostsToMap(organisationName: string, mappings: CostMapping[]): string {
	if (mappings.length === 0) return `Every cost in ${organisationName}'s books is mapped to the invoices it earned.`;
	return [`${mappings.length} of ${organisationName}'s costs are not fully mapped to invoices, oldest first:`, ...mappings.map(costLineWords)].join('\n');
}
