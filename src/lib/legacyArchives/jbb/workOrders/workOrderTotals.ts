import { roundedToPence } from '../labour/labourFigures';
import type { OrderGroup } from './workOrderGroups';

/** The table's foot: what every group adds up to. */
export type OrderGroupsTotal = { orderCount: number; committed: number; paid: number; remaining: number; leftToInvoice: number; isPaidKnown: boolean };

/** The groups added up, an order counted once however many groups its lines fall in. */
export function totalOfGroups(groups: OrderGroup[]): OrderGroupsTotal {
	const sum = (amountOf: (group: OrderGroup) => number) => roundedToPence(groups.reduce((total, group) => total + amountOf(group), 0));
	const orderIds = new Set(groups.flatMap((group) => group.workOrderIds));
	const paid = sum((group) => group.paid);
	return {
		orderCount: orderIds.size,
		committed: sum((group) => group.committed),
		paid,
		remaining: roundedToPence(sum((group) => group.knownCommitted) - paid),
		leftToInvoice: roundedToPence(sum((group) => group.committed) - sum((group) => group.invoiced)),
		isPaidKnown: groups.some((group) => group.isPaidKnown)
	};
}
