import { numberOf } from '../../labour/labourFigures';
import { KeptCodes, type FinancialsExport, type KeptRow } from '../../financials/financialsExport';

/** What the project's work orders commit and what suppliers have invoiced against them. */
export type WorkOrderCash = { committed: number; invoiced: number };

const sumOf = (rows: KeptRow[], amountOf: (row: KeptRow) => number) => rows.reduce((total, row) => total + amountOf(row), 0);

/** Every order but a rejected one counts as committed, drafts included; invoiced is the links to the project's orders. */
export function workOrderCashOf(kept: FinancialsExport): WorkOrderCash {
	const { projectId, workOrders, workOrderLinks } = kept;
	const isCommitting = (order: KeptRow) => order.ProjectId === projectId && order.Status !== KeptCodes.rejectedOrder;
	const committed = sumOf(workOrders.filter(isCommitting), (order) => numberOf(order.Value));
	const invoiced = sumOf(
		workOrderLinks.filter((link) => link.ProjectId === projectId),
		(link) => numberOf(link.Amount)
	);
	return { committed, invoiced };
}
