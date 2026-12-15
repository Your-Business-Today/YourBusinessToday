import { numberOf } from '../labour/labourFigures';
import { CodeSums } from './codeSums';
import { KeptCodes, type FinancialsExport } from './financialsExport';

/** What the project's live work orders commit on each code: every order but the cancelled and the rejected. */
export function committedByCode(kept: FinancialsExport): CodeSums {
	const isLive = (status: string) => status !== KeptCodes.cancelledOrder && status !== KeptCodes.rejectedOrder;
	const liveOrders = new Set(
		kept.workOrders.filter((order) => order.ProjectId === kept.projectId && isLive(order.Status)).map((order) => order.WorkOrderId)
	);
	const committed = new CodeSums();
	for (const line of kept.workOrderLines) {
		const code = (line.CostCode ?? '').trim();
		const isCounted = liveOrders.has(line.WorkOrderId) && code !== '';
		if (!isCounted) continue;
		committed.add(line.CostCode, numberOf(line.LineTotal));
	}
	return committed;
}
