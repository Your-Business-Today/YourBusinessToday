import { roundedToPence } from '../labour/labourFigures';
import { poundsOf } from '../valuations/valuationFigures';
import type { ArchivedWorkOrder } from './workOrderRecords';
import { billingFor, type WorkOrderBilling } from './workOrderPayments';

/** The two ways the tab reads its lines. */
export type WorkOrderGrouping = 'costCentre' | 'supplier';

const bySupplier = 'supplier';

/** The grouping a page address asks for: by supplier when it says so, else by cost centre as the portal opened. */
export function groupingOf(asked: string | null): WorkOrderGrouping {
	return asked === bySupplier ? 'supplier' : 'costCentre';
}

/** The two groupings as tabs. */
export const groupingTabs = [
	{ key: 'costCentre', label: 'Cost centre', count: null, href: '?' },
	{ key: 'supplier', label: 'Supplier', count: null, href: `?by=${bySupplier}` }
];

/** The page's heading for a grouping. */
export const groupingTitles: Record<WorkOrderGrouping, string> = { costCentre: 'Work orders by cost centre', supplier: 'Work orders by supplier' };

/** One sentence of the summary line, with the hover that explains it where it needs one. */
export type SummaryPart = { text: string; title?: string };

const draftsNote = 'Drafts count in the Financials tab’s committed figures but not in this tab’s issued totals';

const sumOf = <Item>(items: Item[], amountOf: (item: Item) => number) => roundedToPence(items.reduce((total, item) => total + amountOf(item), 0));

/** The summary line above the table, sentence by sentence, as the portal wrote it. */
export function summaryPartsOf(orders: ArchivedWorkOrder[], billing: Map<string, WorkOrderBilling>): SummaryPart[] {
	const live = orders.filter((order) => order.isLive);
	const drafts = orders.filter((order) => order.isDraft);
	const billingOf = (order: ArchivedWorkOrder) => billingFor(billing, order);
	const known = live.filter((order) => billingOf(order)?.isPaymentKnown ?? false);
	const committed = sumOf(live, (order) => order.value);
	const paid = sumOf(known, (order) => billingOf(order)?.paid ?? 0);
	const parts: SummaryPart[] = [
		{ text: `${live.length} work order${live.length === 1 ? '' : 's'} issued` },
		{ text: `${poundsOf(committed)} committed` },
		{ text: `${poundsOf(paid)} paid` },
		{ text: `${poundsOf(roundedToPence(sumOf(known, (order) => order.value) - paid))} remaining` }
	];
	const unlinked = sumOf(
		live.filter((order) => !known.includes(order)),
		(order) => order.value
	);
	const invoiced = sumOf(live, (order) => billingOf(order)?.invoiced ?? 0);
	return [...parts, ...unlinkedPartsOf(unlinked), ...draftsPartsOf(drafts), ...invoicedPartsOf(live.length, invoiced, committed)];
}

function unlinkedPartsOf(unlinked: number): SummaryPart[] {
	const isAnyUnlinked = unlinked !== 0;
	return isAnyUnlinked ? [{ text: `${poundsOf(unlinked)} on orders with no bill linked` }] : [];
}

function draftsPartsOf(drafts: ArchivedWorkOrder[]): SummaryPart[] {
	return drafts.length > 0 ? [draftsPartOf(drafts)] : [];
}

function invoicedPartsOf(liveCount: number, invoiced: number, committed: number): SummaryPart[] {
	if (liveCount === 0) return [];
	const leftToInvoice = roundedToPence(committed - invoiced);
	return [{ text: `${poundsOf(invoiced)} invoiced against orders` }, { text: `${poundsOf(leftToInvoice)} left to invoice` }];
}

function draftsPartOf(drafts: ArchivedWorkOrder[]): SummaryPart {
	const draftValue = sumOf(drafts, (order) => order.value);
	const noun = drafts.length === 1 ? 'draft' : 'drafts';
	return { text: `${poundsOf(draftValue)} in ${drafts.length} ${noun} awaiting approval †`, title: draftsNote };
}

/** What the tab says when it has no line to show. */
export function emptyMessageOf(orders: ArchivedWorkOrder[]): string {
	if (orders.length === 0) return 'No work orders recorded for this project yet.';
	return 'Nothing stands issued — every work order on this project is still awaiting approval, or was rejected or cancelled.';
}

/** The footnote under the table, sentence by sentence. */
export function footnotesOf(grouping: WorkOrderGrouping): string[] {
	const per = grouping === 'supplier' ? 'supplier' : 'cost centre';
	return [
		`Committed is the sum of work-order line totals per ${per}; one order can span several cost centres, so its value may appear split across rows.`,
		'Paid is what Xero has settled against the bills linked to each order, spread across its lines by value. An order with no bill linked to it shows “–” rather than £0.00, because nothing is known about what has been paid on it.',
		'A credit order has no supplier bill due on it, so its £0.00 paid is a fact and its full credit counts in the remaining figure.'
	];
}

/** The left to invoice column's hover. */
export const leftToInvoiceTitle = 'Committed value not yet invoiced (a whole-order figure spread across its cost-centre lines by value)';
