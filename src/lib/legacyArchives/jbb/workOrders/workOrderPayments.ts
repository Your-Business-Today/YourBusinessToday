import type { KeptRow } from '../financials/financialsExport';
import { numberOf, roundedToPence } from '../labour/labourFigures';
import { paidNetOf, settledFractionOf } from '../finance/cashflow/billPayments';
import type { ArchivedWorkOrder, ArchivedWorkOrderLine } from './workOrderRecords';
import { invoicingOf, paymentOf, type WorkOrderInvoicing, type WorkOrderPayment } from './workOrderStatus';

/** What suppliers have billed against one order and what Xero has settled of it. */
export type WorkOrderBilling = {
	invoiced: number;
	paid: number;
	linkedCount: number;
	remaining: number;
	isLinked: boolean;
	invoicing: WorkOrderInvoicing;
	payment: WorkOrderPayment;
	isPaymentKnown: boolean;
};

/** The kept rows an order's billing is read from. */
export type KeptBilling = { projectId: string; links: KeptRow[]; ledgerLines: KeptRow[] };

type LinkTally = { invoiced: number; paid: number; ledgerLineIds: Set<string> };

const keyOf = (id: string | undefined) => (id ?? '').toLowerCase();

/** Each order's billing, keyed by its id in lower case, from the links to the project's orders. */
export function billingByOrder(orders: ArchivedWorkOrder[], lines: ArchivedWorkOrderLine[], kept: KeptBilling): Map<string, WorkOrderBilling> {
	const tallies = linkTalliesOf(kept);
	return new Map(orders.map((order) => [keyOf(order.workOrderId), billingOf(order, lines, tallies.get(keyOf(order.workOrderId)))]));
}

/** An order's billing looked up by its id. */
export function billingFor(billing: Map<string, WorkOrderBilling>, order: ArchivedWorkOrder): WorkOrderBilling | undefined {
	return billing.get(keyOf(order.workOrderId));
}

function linkTalliesOf({ projectId, links, ledgerLines }: KeptBilling): Map<string, LinkTally> {
	const linesById = new Map(ledgerLines.map((line) => [line.XeroLedgerLineId, line]));
	const tallies = new Map<string, LinkTally>();
	for (const link of links.filter((each) => each.ProjectId === projectId)) {
		const tally = tallies.get(keyOf(link.WorkOrderId)) ?? { invoiced: 0, paid: 0, ledgerLineIds: new Set<string>() };
		addLink(tally, link, linesById.get(link.XeroLedgerLineId));
		tallies.set(keyOf(link.WorkOrderId), tally);
	}
	return tallies;
}

function addLink(tally: LinkTally, link: KeptRow, ledgerLine: KeptRow | undefined) {
	const amount = numberOf(link.Amount);
	tally.invoiced += amount;
	tally.ledgerLineIds.add(link.XeroLedgerLineId ?? '');
	if (ledgerLine === undefined) return;
	const standing = { invoiceTotal: numberOf(ledgerLine.InvoiceTotal), amountDue: numberOf(ledgerLine.AmountDue), invoiceStatus: ledgerLine.InvoiceStatus ?? '' };
	tally.paid += paidNetOf(amount, settledFractionOf(standing));
}

function billingOf(order: ArchivedWorkOrder, lines: ArchivedWorkOrderLine[], tally: LinkTally | undefined): WorkOrderBilling {
	const isLinked = tally !== undefined;
	const ledgerLineIds = tally?.ledgerLineIds ?? new Set<string>();
	const invoiced = roundedToPence(tally?.invoiced ?? 0);
	const paid = roundedToPence(tally?.paid ?? openingPaidOf(order, lines));
	const remaining = roundedToPence(order.value - invoiced);
	const payment = paymentOf({ isLinked, paid, value: order.value });
	return { invoiced, paid, linkedCount: ledgerLineIds.size, remaining, isLinked, invoicing: invoicingOf(invoiced, remaining), payment, isPaymentKnown: payment !== 'Not linked' };
}

function openingPaidOf(order: ArchivedWorkOrder, lines: ArchivedWorkOrderLine[]): number {
	const isOrders = (line: ArchivedWorkOrderLine) => keyOf(line.workOrderId) === keyOf(order.workOrderId);
	return lines.filter(isOrders).reduce((total, line) => total + line.paidToDate, 0);
}
