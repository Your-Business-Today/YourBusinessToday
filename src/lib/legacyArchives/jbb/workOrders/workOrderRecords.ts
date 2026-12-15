import type { KeptRow } from '../financials/financialsExport';
import { isKeptTrue, numberOf } from '../labour/labourFigures';

const statusCodes = { draft: '0', cancelled: '3', rejected: '4' } as const;
const numberWidth = 4;
const draftReference = 'Draft';
const rejectedReference = 'Rejected';

/** One work order as the portal's WorkOrders table kept it. */
export type ArchivedWorkOrder = {
	workOrderId: string;
	number: number;
	reference: string;
	title: string;
	isDraft: boolean;
	isRejected: boolean;
	isCancelled: boolean;
	isLive: boolean;
	value: number;
	subcontractorId: string;
	depositPercent: number;
	isWithAccounts: boolean;
	fields: KeptRow;
};

/** One priced line of a work order. */
export type ArchivedWorkOrderLine = {
	workOrderLineId: string;
	workOrderId: string;
	title: string;
	description: string;
	costType: string;
	costCode: string;
	quantity: number;
	unit: string;
	unitCost: number;
	lineTotal: number;
	paidToDate: number;
	sortOrder: number;
};

/** A work order from its kept row, its reference spelt with the project's as the portal spelt it. */
export function archivedWorkOrderOf(fields: KeptRow, projectReference: string): ArchivedWorkOrder {
	const status = fields.Status ?? '';
	const isDraft = status === statusCodes.draft;
	const isRejected = status === statusCodes.rejected;
	const isCancelled = status === statusCodes.cancelled;
	const number = numberOf(fields.Number);
	return {
		workOrderId: fields.WorkOrderId ?? '',
		number,
		reference: referenceOf(number, isDraft, isRejected, projectReference),
		title: fields.Title ?? '',
		isDraft,
		isRejected,
		isCancelled,
		isLive: !isDraft && !isRejected && !isCancelled,
		value: numberOf(fields.Value),
		subcontractorId: fields.SubcontractorId ?? '',
		depositPercent: numberOf(fields.DepositPercent),
		isWithAccounts: (fields.ForwardedToAccountsAt ?? '') !== '',
		fields
	};
}

/** A work order line from its kept row. */
export function archivedWorkOrderLineOf(fields: KeptRow): ArchivedWorkOrderLine {
	return {
		workOrderLineId: fields.WorkOrderLineId ?? '',
		workOrderId: fields.WorkOrderId ?? '',
		title: fields.Title ?? '',
		description: fields.Description ?? '',
		costType: fields.CostType ?? '',
		costCode: (fields.CostCode ?? '').trim(),
		quantity: numberOf(fields.Quantity),
		unit: fields.Unit ?? '',
		unitCost: numberOf(fields.UnitCost),
		lineTotal: numberOf(fields.LineTotal),
		paidToDate: numberOf(fields.PaidToDate),
		sortOrder: numberOf(fields.SortOrder)
	};
}

/** Whether the order was kept as one that carries a deposit. */
export function isDepositRequired(order: ArchivedWorkOrder): boolean {
	const { fields } = order;
	return isKeptTrue(fields.DepositRequired) && (fields.DepositPercent ?? '') !== '';
}

function referenceOf(number: number, isDraft: boolean, isRejected: boolean, projectReference: string): string {
	const isUnnumbered = number === 0;
	if (isUnnumbered && isDraft) return draftReference;
	if (isUnnumbered && isRejected) return rejectedReference;
	const shortReference = `WO-${String(number).padStart(numberWidth, '0')}`;
	const trimmed = projectReference.trim();
	return trimmed === '' ? shortReference : `${trimmed}-${shortReference}`;
}
