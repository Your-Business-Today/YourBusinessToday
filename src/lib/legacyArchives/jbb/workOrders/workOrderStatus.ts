import type { ArchivedWorkOrder } from './workOrderRecords';

/** How much of an order suppliers have billed. */
export type WorkOrderInvoicing = 'Not invoiced' | 'Part invoiced' | 'Fully invoiced' | 'Over-invoiced';

/** What is known of what has been paid on an order. */
export type WorkOrderPayment = 'Not linked' | 'Unpaid' | 'Part paid' | 'Paid' | 'No bill due' | 'Opening balance';

/** Where an order stands in the purchasing flow, read never stored, as the portal read it. */
export type WorkOrderStage = 'Awaiting approval' | 'Approved' | 'With Accounts' | 'Invoiced' | 'Paid' | 'Rejected' | 'Cancelled';

/** The facts an order's payment standing is read from. */
export type PaymentFacts = { isLinked: boolean; paid: number; value: number };

const nothing = 0;
const paidInFull: WorkOrderPayment = 'Paid';
const notInvoiced: WorkOrderInvoicing = 'Not invoiced';

/** The order's invoicing, from what has been billed and what is left of its value. */
export function invoicingOf(invoiced: number, remaining: number): WorkOrderInvoicing {
	if (invoiced === nothing) return 'Not invoiced';
	if (remaining < nothing) return 'Over-invoiced';
	if (remaining === nothing) return 'Fully invoiced';
	return 'Part invoiced';
}

/** The order's payment standing, from its linked bills or, with none, what was carried over. */
export function paymentOf({ isLinked, paid, value }: PaymentFacts): WorkOrderPayment {
	if (!isLinked) return unlinkedPaymentOf(paid, value);
	if (paid <= nothing) return 'Unpaid';
	const isPaidInFull = value > nothing && paid >= value;
	return isPaidInFull ? 'Paid' : 'Part paid';
}

function unlinkedPaymentOf(paid: number, value: number): WorkOrderPayment {
	if (paid !== nothing) return 'Opening balance';
	if (value < nothing) return 'No bill due';
	return 'Not linked';
}

/** What each payment standing means, as the portal's hover said it. */
export const paymentTitles: Record<WorkOrderPayment, string> = {
	'Not linked': 'No Xero bill is linked to this order yet, so nothing is known about what has been paid',
	Unpaid: 'Bills are linked to this order and Xero has settled none of them yet',
	'Part paid': 'Xero has settled some of the bills linked to this order',
	Paid: 'Xero has settled the bills linked to this order to its full value',
	'No bill due': 'A credit order — no supplier bill is ever due on it, so its £0.00 paid is a fact and its full credit counts in the remaining figure',
	'Opening balance': 'Carried over from Buildertrend at migration — no Xero bill is linked to this order yet'
};

/** The order's stage from its status, what Accounts was sent and its billing. */
export function stageOf(order: ArchivedWorkOrder, invoicing: WorkOrderInvoicing, payment: WorkOrderPayment): WorkOrderStage {
	if (order.isDraft) return 'Awaiting approval';
	if (order.isRejected) return 'Rejected';
	if (order.isCancelled) return 'Cancelled';
	if (payment === paidInFull) return 'Paid';
	if (invoicing !== notInvoiced) return 'Invoiced';
	return order.isWithAccounts ? 'With Accounts' : 'Approved';
}
