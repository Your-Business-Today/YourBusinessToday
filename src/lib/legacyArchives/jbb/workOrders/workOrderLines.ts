import { proportionalShares } from '../financials/shares';
import { roundedToPence } from '../labour/labourFigures';
import type { ArchivedWorkOrder, ArchivedWorkOrderLine } from './workOrderRecords';
import { billingFor, type WorkOrderBilling } from './workOrderPayments';

/** One line of a live order with its share of what the order has been billed and paid. */
export type OrderLineRow = {
	line: ArchivedWorkOrderLine;
	order: ArchivedWorkOrder;
	workOrderId: string;
	workOrderLineId: string;
	costCode: string;
	lineTotal: number;
	billing: WorkOrderBilling | undefined;
	paid: number;
	invoicedShare: number;
	isPaymentKnown: boolean;
};

const nothing = 0;

/** The live orders' lines in order number and line order, each carrying its share of the order's billing. */
export function orderLineRowsOf(orders: ArchivedWorkOrder[], lines: ArchivedWorkOrderLine[], billing: Map<string, WorkOrderBilling>): OrderLineRow[] {
	const liveOrders = [...orders].filter((order) => order.isLive).sort((first, second) => first.number - second.number);
	return liveOrders.flatMap((order) => rowsOfOrder(order, linesOfOrder(order, lines), billingFor(billing, order)));
}

/** An order's own lines in the order the portal kept them. */
export function linesOfOrder(order: ArchivedWorkOrder, lines: ArchivedWorkOrderLine[]): ArchivedWorkOrderLine[] {
	const orderKey = order.workOrderId.toLowerCase();
	return lines.filter((line) => line.workOrderId.toLowerCase() === orderKey).sort((first, second) => first.sortOrder - second.sortOrder);
}

/** What each of an order's lines has been paid: the linked bills' settled sum spread by line value, else as kept. */
export function paidPerLine(orderLines: ArchivedWorkOrderLine[], billing: WorkOrderBilling | undefined): number[] {
	if (billing === undefined || !billing.isLinked) return orderLines.map((line) => line.paidToDate);
	return spreadByValue(billing.paid, orderLines);
}

function rowsOfOrder(order: ArchivedWorkOrder, orderLines: ArchivedWorkOrderLine[], billing: WorkOrderBilling | undefined): OrderLineRow[] {
	const paid = paidPerLine(orderLines, billing);
	const orderTotal = orderLines.reduce((total, line) => total + line.lineTotal, nothing);
	const invoiced = billing?.invoiced ?? nothing;
	return orderLines.map((line, index) => ({
		line,
		order,
		workOrderId: order.workOrderId,
		workOrderLineId: line.workOrderLineId,
		costCode: line.costCode,
		lineTotal: line.lineTotal,
		billing,
		paid: paid[index],
		invoicedShare: orderTotal === nothing ? nothing : roundedToPence((invoiced * line.lineTotal) / orderTotal),
		isPaymentKnown: billing?.isPaymentKnown ?? false
	}));
}

function spreadByValue(total: number, orderLines: ArchivedWorkOrderLine[]): number[] {
	const weights = orderLines.map((line) => line.lineTotal);
	const weightSum = weights.reduce((sum, weight) => sum + weight, nothing);
	if (weightSum !== nothing) return proportionalShares(total, weights);
	return orderLines.map((_line, index) => (index === 0 ? total : nothing));
}
