import { numberOf } from '../labour/labourFigures';
import { KeptCodes, type FinancialsExport, type KeptRow } from './financialsExport';
import { packagedOrderIdsOf } from './packagedScope';

const orderNumberWidth = 4;
const descriptionLength = 44;
const unfinishedOrders: string[] = [KeptCodes.draftOrder, KeptCodes.cancelledOrder, KeptCodes.rejectedOrder];

/** A live work order no package holds. */
export interface UnpackagedOrder {
	reference: string;
	companyName: string;
	amount: number;
}

/** A counted sales line with value no package has taken yet. */
export interface UnpackagedSalesLine {
	code: string;
	description: string;
	shortDescription: string;
	remaining: number;
}

/** What is not yet reconciled: the orders in no package, and the sales value not yet in one, largest first. */
export interface UnpackagedScope {
	orders: UnpackagedOrder[];
	salesLines: UnpackagedSalesLine[];
}

/** The project's not-yet-packaged orders and sales, as the portal's Packages section listed them. */
export function unpackagedScopeOf(kept: FinancialsExport, projectReference: string): UnpackagedScope {
	return { orders: unpackagedOrdersOf(kept, projectReference), salesLines: unpackagedSalesLinesOf(kept) };
}

function unpackagedOrdersOf(kept: FinancialsExport, projectReference: string): UnpackagedOrder[] {
	const packaged = packagedOrderIdsOf(kept);
	const companies = new Map(kept.subcontractors.map((company) => [company.SubcontractorId, company.CompanyName ?? '']));
	const isWaiting = (order: KeptRow) =>
		order.ProjectId === kept.projectId && !unfinishedOrders.includes(order.Status) && !packaged.has(order.WorkOrderId);
	return kept.workOrders
		.filter(isWaiting)
		.sort((first, second) => numberOf(first.Number) - numberOf(second.Number))
		.map((order) => ({
			reference: `${projectReference}-WO-${String(numberOf(order.Number)).padStart(orderNumberWidth, '0')}`,
			companyName: companies.get(order.SubcontractorId) ?? '',
			amount: kept.workOrderLines
				.filter((line) => line.WorkOrderId === order.WorkOrderId)
				.reduce((total, line) => total + numberOf(line.LineTotal), 0)
		}));
}

function unpackagedSalesLinesOf(kept: FinancialsExport): UnpackagedSalesLine[] {
	const assigned = new Map<string, number>();
	for (const slice of kept.packageSalesLines.filter((each) => each.ProjectId === kept.projectId))
		assigned.set(slice.ValuationLineItemId, (assigned.get(slice.ValuationLineItemId) ?? 0) + numberOf(slice.Amount));
	const isCounted = (line: KeptRow) => line.LineType !== KeptCodes.declinedLine && line.LineType !== KeptCodes.tbcLine;
	return kept.valuationLines
		.filter((line) => isCounted(line) && numberOf(line.LineAmount) !== 0)
		.map((line) => salesLineOf(line, numberOf(line.LineAmount) - (assigned.get(line.ValuationLineItemId) ?? 0)))
		.filter((line) => line.remaining !== 0)
		.sort((first, second) => Math.abs(second.remaining) - Math.abs(first.remaining));
}

function salesLineOf(line: KeptRow, remaining: number): UnpackagedSalesLine {
	const description = line.Description ?? '';
	const isLong = description.length > descriptionLength;
	return {
		code: line.CostCode ?? '',
		description,
		shortDescription: isLong ? `${description.slice(0, descriptionLength)}…` : description,
		remaining
	};
}
