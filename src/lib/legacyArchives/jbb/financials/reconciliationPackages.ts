import { isKeptTrue, numberOf } from '../labour/labourFigures';
import type { FinancialsExport, KeptRow } from './financialsExport';
import { byName } from './lineHeadings';
import { openPackageFigures, type PackageMembers } from './packageFigures';

/** One reconciliation package's row, as the portal's package report worked it out. */
export interface PackageRow {
	id: string;
	name: string;
	isLocked: boolean;
	lockedAt: string;
	workOrderCount: number;
	salesLineCount: number;
	costLineCount: number;
	sales: number;
	claimed: number;
	target: number;
	woCommitted: number;
	invoiced: number;
	committedOrDirect: number;
	drawdown: number;
	margin: number;
	profitLoss: number;
}

/** The project's reconciliation packages by name, a locked one at the figures frozen when it was locked. */
export function packagesOf(kept: FinancialsExport): PackageRow[] {
	const ofProject = (rows: KeptRow[]) => rows.filter((row) => row.ProjectId === kept.projectId);
	const [orders, salesLines, costLines] = [ofProject(kept.packageOrders), ofProject(kept.packageSalesLines), ofProject(kept.packageCostLines)];
	return ofProject(kept.packages)
		.sort((first, second) => byName(first.Name ?? '', second.Name ?? ''))
		.map((reconciliationPackage) => {
			const isMember = (row: KeptRow) => row.ReconciliationPackageId === reconciliationPackage.ReconciliationPackageId;
			const members = { orders: orders.filter(isMember), salesLines: salesLines.filter(isMember), costLines: costLines.filter(isMember) };
			return rowOf(kept, reconciliationPackage, members);
		});
}

function rowOf(kept: FinancialsExport, reconciliationPackage: KeptRow, members: PackageMembers): PackageRow {
	const { orders, salesLines, costLines } = members;
	const heading = {
		id: reconciliationPackage.ReconciliationPackageId,
		name: reconciliationPackage.Name ?? '',
		isLocked: isKeptTrue(reconciliationPackage.IsLocked),
		lockedAt: reconciliationPackage.LockedAt ?? '',
		workOrderCount: orders.length,
		salesLineCount: salesLines.length,
		costLineCount: costLines.length
	};
	if (!heading.isLocked) return { ...heading, ...openPackageFigures(kept, members) };
	return {
		...heading,
		sales: numberOf(reconciliationPackage.LockedSalesValue),
		claimed: numberOf(reconciliationPackage.LockedClaimedToDate),
		target: numberOf(reconciliationPackage.LockedTargetCost),
		woCommitted: numberOf(reconciliationPackage.LockedWoCommitted),
		invoiced: numberOf(reconciliationPackage.LockedInvoicedCost),
		committedOrDirect: 0,
		drawdown: 0,
		margin: 0,
		profitLoss: numberOf(reconciliationPackage.LockedProfitLoss)
	};
}
