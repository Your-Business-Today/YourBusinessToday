import type { KeptRow } from '../financials/financialsExport';
import { billingByOrder, billingFor } from './workOrderPayments';
import { isDepositRequired, type ArchivedWorkOrderLine } from './workOrderRecords';
import { linesOfOrder, paidPerLine } from './workOrderLines';
import { unknownSupplier } from './workOrderGroups';
import type { KeptWorkOrders } from './workOrdersTab';
import { addressLinesOf, depositSentenceOf, paymentTermsDaysOf, programmeLinesOf, signatureNameOf, ukDateOf, ukMomentOf } from './purchaseOrderSheet';

/** One signature box of the sheet: who signed and when, or what it still waits for. */
export type PurchaseOrderSignature = { isSigned: boolean; name: string; caption: string; signedAt: string };

/** A work order's purchase order, as the portal's sheet printed it. */
export type PurchaseOrderView = {
	reference: string;
	isDraft: boolean;
	title: string;
	value: number;
	createdOn: string;
	releasedOn: string;
	scheduledCompletion: string;
	supplierName: string;
	supplierLines: string[];
	jobName: string;
	jobLines: string[];
	scope: string;
	programmeLines: string[];
	paymentTermsDays: number;
	depositSentence: string;
	lines: { line: ArchivedWorkOrderLine; paid: number }[];
	linesTotal: number;
	paidTotal: number;
	approval: PurchaseOrderSignature;
	acceptance: PurchaseOrderSignature;
};

const supplierAddress = ['ContactName', 'AddressLine', 'Town', 'County', 'Postcode'];
const jobAddress = ['AddressLine', 'Town', 'Postcode'];

/** The order's purchase order; none when the project kept no such order. */
export function purchaseOrderOf(kept: KeptWorkOrders, workOrderId: string, projectFields: KeptRow, directoryUsers: KeptRow[]): PurchaseOrderView | null {
	const order = kept.orders.find((each) => each.workOrderId.toLowerCase() === workOrderId.toLowerCase());
	if (order === undefined) return null;
	const { fields } = order;
	const supplier = kept.subcontractors.find((company) => (company.SubcontractorId ?? '').toLowerCase() === order.subcontractorId.toLowerCase());
	const orderLines = linesOfOrder(order, kept.lines);
	const paid = paidPerLine(orderLines, billingFor(billingByOrder(kept.orders, kept.lines, kept), order));
	const supplierName = (supplier?.CompanyName ?? '').trim() || unknownSupplier;
	return {
		reference: order.reference,
		isDraft: order.isDraft,
		title: order.title || supplierName,
		value: order.value,
		createdOn: ukDateOf(fields.CreatedAt),
		releasedOn: order.isDraft ? '— on approval' : ukDateOf(fields.AwardedAt),
		scheduledCompletion: ukDateOf(fields.ScheduledCompletion) || '—',
		supplierName,
		supplierLines: supplier === undefined ? [] : addressLinesOf(supplier, supplierAddress),
		jobName: projectFields.Name ?? '',
		jobLines: addressLinesOf(projectFields, jobAddress),
		scope: fields.Scope ?? '',
		programmeLines: programmeLinesOf(order),
		paymentTermsDays: paymentTermsDaysOf(supplier),
		depositSentence: depositSentenceOf(order, isDepositRequired(order)),
		...sheetLinesOf(orderLines, paid),
		approval: approvalOf(fields, order.isDraft, directoryUsers),
		acceptance: acceptanceOf(fields)
	};
}

function sheetLinesOf(orderLines: ArchivedWorkOrderLine[], paid: number[]) {
	return {
		lines: orderLines.map((line, index) => ({ line, paid: paid[index] })),
		linesTotal: orderLines.reduce((total, line) => total + line.lineTotal, 0),
		paidTotal: paid.reduce((total, amount) => total + amount, 0)
	};
}

function approvalOf(fields: KeptRow, isDraft: boolean, directoryUsers: KeptRow[]): PurchaseOrderSignature {
	if (isDraft) return { isSigned: false, name: '', caption: 'Awaiting approval', signedAt: '' };
	const email = fields.AwardedByEmail ?? '';
	const user = directoryUsers.find((each) => (each.Email ?? '').toLowerCase() === email.toLowerCase());
	return { isSigned: true, name: signatureNameOf(user?.DisplayName, email), caption: 'Approved by', signedAt: ukMomentOf(fields.AwardedAt) };
}

function acceptanceOf(fields: KeptRow): PurchaseOrderSignature {
	if ((fields.AcceptedAt ?? '') === '') return { isSigned: false, name: '', caption: 'Awaiting electronic acceptance', signedAt: '' };
	const name = signatureNameOf(fields.AcceptedByName, fields.AcceptedByEmail);
	return { isSigned: true, name, caption: 'Electronically accepted by', signedAt: ukMomentOf(fields.AcceptedAt) };
}
