import { salesCompletionOf } from './costCentreSummary';
import type { LineFigures } from './lineFigures';
import { packageFiguresOf } from './packageLines';
import type { PackageRow } from './reconciliationPackages';

/** The netted centres' total with every package's own figures added, as the portal totalled the table. */
export function totalWithPackages(nettedTotal: LineFigures, packages: PackageRow[]): LineFigures {
	const total = { ...nettedTotal };
	for (const figures of packages.map(packageFiguresOf)) {
		total.contractSales += figures.contractSales;
		total.claim += figures.claim;
		total.target += figures.target;
		total.workOrders += figures.workOrders;
		total.committed += figures.committed;
		total.drawdown += figures.drawdown;
		total.overspend += figures.overspend;
		total.profitLoss += figures.profitLoss;
		total.costOfSales += figures.costOfSales;
	}
	total.forecast = total.committed + total.drawdown;
	total.salesCompletion = salesCompletionOf(total.claim, total.contractSales);
	return total;
}
