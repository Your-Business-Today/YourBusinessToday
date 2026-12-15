import type { KeptRow } from '../financials/financialsExport';
import { billingByOrder, billingFor, type KeptBilling, type WorkOrderBilling } from './workOrderPayments';
import type { ArchivedWorkOrder, ArchivedWorkOrderLine } from './workOrderRecords';
import { groupsByCostCentre, groupsBySupplier, unknownSupplier, type OrderGroup } from './workOrderGroups';
import { linesOfOrder, orderLineRowsOf } from './workOrderLines';
import { paymentTitles, stageOf, type WorkOrderStage } from './workOrderStatus';
import { emptyMessageOf, footnotesOf, summaryPartsOf, type SummaryPart, type WorkOrderGrouping } from './workOrderSummary';

/** What the tab shows of one order beside its lines. */
export type OrderListing = {
	workOrderId: string;
	reference: string;
	title: string;
	supplierName: string;
	value: number;
	stage: WorkOrderStage;
	billing: WorkOrderBilling | undefined;
	paymentTitle: string;
};

/** The Work Orders tab of one project, read from the export. */
export type WorkOrdersTab = {
	grouping: WorkOrderGrouping;
	groups: OrderGroup[];
	listings: Record<string, OrderListing>;
	centreNames: Record<string, string>;
	summary: SummaryPart[];
	emptyMessage: string;
	footnotes: string[];
	drafts: OrderListing[];
	rejected: OrderListing[];
	cancelled: OrderListing[];
	withoutLines: OrderListing[];
};

/** The kept rows the tab is read from. */
export type KeptWorkOrders = KeptBilling & { orders: ArchivedWorkOrder[]; lines: ArchivedWorkOrderLine[]; costCentres: KeptRow[]; subcontractors: KeptRow[] };

/** The tab as the portal laid it out, grouped as asked. */
export function workOrdersTabOf(kept: KeptWorkOrders, grouping: WorkOrderGrouping): WorkOrdersTab {
	const { orders, lines } = kept;
	const billing = billingByOrder(orders, lines, kept);
	const supplierNames = supplierNamesOf(kept.subcontractors);
	const listings = Object.fromEntries(orders.map((order) => [order.workOrderId, listingOf(order, billingFor(billing, order), supplierNames)]));
	const rows = orderLineRowsOf(orders, lines, billing);
	const supplierOf = (workOrderId: string) => listings[workOrderId]?.supplierName ?? unknownSupplier;
	const listed = (isShown: (order: ArchivedWorkOrder) => boolean) => orders.filter(isShown).map((order) => listings[order.workOrderId]);
	return {
		grouping,
		groups: grouping === 'supplier' ? groupsBySupplier(rows, (row) => supplierOf(row.workOrderId)) : groupsByCostCentre(rows, kept.costCentres),
		listings,
		centreNames: centreNamesOf(kept.costCentres),
		summary: summaryPartsOf(orders, billing),
		emptyMessage: emptyMessageOf(orders),
		footnotes: footnotesOf(grouping),
		drafts: listed((order) => order.isDraft),
		rejected: listed((order) => order.isRejected),
		cancelled: listed((order) => order.isCancelled),
		withoutLines: listed((order) => order.isLive && linesOfOrder(order, lines).length === 0)
	};
}

function listingOf(order: ArchivedWorkOrder, billing: WorkOrderBilling | undefined, supplierNames: Map<string, string>): OrderListing {
	const payment = billing?.payment ?? 'Not linked';
	return {
		workOrderId: order.workOrderId,
		reference: order.reference,
		title: order.title,
		supplierName: supplierNames.get(order.subcontractorId.toLowerCase()) || unknownSupplier,
		value: order.value,
		stage: stageOf(order, billing?.invoicing ?? 'Not invoiced', payment),
		billing,
		paymentTitle: paymentTitles[payment]
	};
}

function supplierNamesOf(subcontractors: KeptRow[]): Map<string, string> {
	return new Map(subcontractors.map((company) => [(company.SubcontractorId ?? '').toLowerCase(), (company.CompanyName ?? '').trim()]));
}

function centreNamesOf(costCentres: KeptRow[]): Record<string, string> {
	return Object.fromEntries(costCentres.map((centre) => [(centre.Code ?? '').trim().toLowerCase(), centre.Name ?? '']));
}
