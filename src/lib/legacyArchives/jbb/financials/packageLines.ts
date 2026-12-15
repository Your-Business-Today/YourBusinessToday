import { salesCompletionOf } from './costCentreSummary';
import type { FinancialsLine } from './financialsLines';
import type { LineFigures } from './lineFigures';
import type { PackageRow } from './reconciliationPackages';

const packageCode = 'PKG';
const alwaysDashed = ['nonWorkOrder', 'costCompletion'];
const dashedWhenLocked = ['committed', 'forecast'];

/** A package as a line of the financials table, beneath the cost centres it nets off. */
export function packageLineOf(row: PackageRow): FinancialsLine {
	return {
		key: `package-${row.id}`,
		code: packageCode,
		name: row.name,
		isGroup: false,
		isPackage: true,
		codes: [],
		figures: packageFiguresOf(row),
		isInPlay: true,
		isLocked: row.isLocked,
		dashedColumns: row.isLocked ? [...alwaysDashed, ...dashedWhenLocked] : alwaysDashed
	};
}

/** What a package adds to the table's total. */
export function packageFiguresOf(row: PackageRow): LineFigures {
	const isOpen = !row.isLocked;
	const committed = isOpen ? row.committedOrDirect : 0;
	const drawdown = isOpen ? Math.max(0, row.drawdown) : 0;
	return {
		contractSales: row.sales,
		salesCompletion: salesCompletionOf(row.claimed, row.sales),
		claim: row.claimed,
		target: row.target,
		workOrders: row.woCommitted,
		nonWorkOrder: 0,
		committed,
		drawdown,
		overspend: isOpen ? Math.min(0, row.drawdown) : 0,
		forecast: committed + drawdown,
		profitLoss: row.isLocked ? row.profitLoss : 0,
		costCompletion: 0,
		costOfSales: row.invoiced,
		isAllFinalised: row.isLocked,
		isAnyFinalised: row.isLocked,
		hasAnyValue: true
	};
}
