import { numberOf, roundedToPence } from '../labour/labourFigures';
import { CodeSums } from './codeSums';
import type { FinancialsExport } from './financialsExport';
import { costLinesById } from './ledgerActuals';
import { latestClaimedByLine } from './salesAndClaims';
import { apportion, codeTotalsByOrder } from './workOrderApportionment';
import { workOrderSlicesOf } from './workOrderSlices';

/** The money on each cost centre that reconciliation packages already account for. */
export interface PackagedScope {
	sales: CodeSums;
	claimed: CodeSums;
	workOrders: CodeSums;
	nonWorkOrder: CodeSums;
	actual: CodeSums;
}

/** Each centre's packaged sales, claim, orders and spend, as the portal's financial summary worked them out. */
export function packagedScopeOf(kept: FinancialsExport): PackagedScope {
	const nonWorkOrder = packagedDirectSpendOf(kept);
	return {
		...packagedSalesOf(kept),
		workOrders: packagedOrdersOf(kept),
		nonWorkOrder,
		actual: packagedOrderSpendOf(kept, nonWorkOrder)
	};
}

/** The work orders some package on the project holds. */
export function packagedOrderIdsOf(kept: FinancialsExport): Set<string> {
	return new Set(kept.packageOrders.filter((member) => member.ProjectId === kept.projectId).map((member) => member.WorkOrderId));
}

function packagedSalesOf(kept: FinancialsExport): { sales: CodeSums; claimed: CodeSums } {
	const sales = new CodeSums();
	const claimed = new CodeSums();
	const linesById = new Map(kept.valuationLines.map((line) => [line.ValuationLineItemId, line]));
	const claimedByLine = latestClaimedByLine(kept);
	for (const slice of kept.packageSalesLines.filter((each) => each.ProjectId === kept.projectId)) {
		const line = linesById.get(slice.ValuationLineItemId);
		const code = line?.CostCode ?? '';
		if (code === '') continue;
		const amount = numberOf(slice.Amount);
		sales.add(code, amount);
		const lineAmount = numberOf(line?.LineAmount);
		const lineClaimed = claimedByLine.get(slice.ValuationLineItemId);
		const isClaimable = lineAmount !== 0 && lineClaimed !== undefined;
		if (!isClaimable) continue;
		const claimedShare = roundedToPence((lineClaimed * amount) / lineAmount);
		claimed.add(code, claimedShare);
	}
	return { sales, claimed };
}

function packagedOrdersOf(kept: FinancialsExport): CodeSums {
	const packagedOrders = packagedOrderIdsOf(kept);
	const workOrders = new CodeSums();
	for (const line of kept.workOrderLines) {
		const isPackagedAndCoded = packagedOrders.has(line.WorkOrderId) && (line.CostCode ?? '') !== '';
		if (!isPackagedAndCoded) continue;
		const lineTotal = numberOf(line.LineTotal);
		workOrders.add(line.CostCode, lineTotal);
	}
	return workOrders;
}

function packagedDirectSpendOf(kept: FinancialsExport): CodeSums {
	const costLines = costLinesById(kept);
	const spend = new CodeSums();
	for (const slice of kept.packageCostLines.filter((each) => each.ProjectId === kept.projectId)) {
		const code = costLines.get(slice.XeroLedgerLineId)?.CostCenterCode ?? '';
		if (code === '') continue;
		const amount = numberOf(slice.Amount);
		spend.add(code, amount);
	}
	return spend;
}

function packagedOrderSpendOf(kept: FinancialsExport, directSpend: CodeSums): CodeSums {
	const packagedOrders = packagedOrderIdsOf(kept);
	const orderCodes = codeTotalsByOrder(kept);
	const actual = directSpend.copy();
	for (const slice of workOrderSlicesOf(kept).filter((each) => packagedOrders.has(each.workOrderId))) {
		const codeTotals = orderCodes.get(slice.workOrderId);
		const shares = codeTotals === undefined ? [{ code: slice.invoiceCode, share: slice.amount }] : apportion(slice.amount, codeTotals);
		for (const { code, share } of shares) actual.add(code, share);
	}
	return actual;
}
