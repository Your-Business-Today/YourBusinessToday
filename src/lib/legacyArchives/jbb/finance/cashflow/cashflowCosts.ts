import type { FinancialsExport, KeptRow } from '../../financials/financialsExport';
import { financialsOf } from '../../financials/financialsLines';
import type { ContractConclusion } from '../profit/concludedProfit';
import { stillForecast } from './cashflowConclusion';
import { purchaseCostLinesOf } from './purchaseCostLines';
import { unallocatedSiteBillsOf, type UnallocatedSiteBill } from './unallocatedSiteBills';
import { settledOnPartPaidOf, unpaidPurchaseLinesOf, type UnpaidPurchaseLine } from './unpaidPurchaseLines';
import { workOrderCashOf } from './workOrderCash';

/** The statement's cost side: what is still to be spent and paid out. */
export type CostSide = {
	drawdown: number;
	committed: number;
	invoicedAgainstOrders: number;
	workOrdersLeftToInvoice: number;
	unpaidLines: UnpaidPurchaseLine[];
	billsUnpaid: number;
	settledOnPartPaid: number;
	unallocatedBills: UnallocatedSiteBill[];
	availableToBuyBack: number;
};

/** The cost side as the portal's Cashflow tab worked it out; the bills tracked to the site are read across every project. */
export function costSideOf(kept: FinancialsExport, allProjects: KeptRow[], conclusion: ContractConclusion | null): CostSide {
	const { total } = financialsOf(kept).netted;
	const { committed, invoiced } = workOrderCashOf(kept);
	const lines = purchaseCostLinesOf(kept.projectId, kept.ledgerLines, kept.costSplits);
	const unpaidLines = unpaidPurchaseLinesOf(lines);
	return {
		drawdown: stillForecast(conclusion, total.drawdown),
		committed,
		invoicedAgainstOrders: invoiced,
		workOrdersLeftToInvoice: stillForecast(conclusion, committed - invoiced),
		unpaidLines,
		billsUnpaid: unpaidLines.reduce((sum, line) => sum + line.outstandingNet, 0),
		settledOnPartPaid: settledOnPartPaidOf(lines),
		unallocatedBills: unallocatedSiteBillsOf(kept.projectId, kept.ledgerLines, allProjects),
		availableToBuyBack: stillForecast(conclusion, -total.overspend)
	};
}
