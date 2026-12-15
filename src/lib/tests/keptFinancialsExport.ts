import type { FinancialsExport } from '$lib/legacyArchives/jbb/financials/financialsExport';

/** The project the made-up financials rows belong to. */
export const keptFinancialsProject = 'project-1';

const costTables = ['valuationLines', 'claims', 'claimLines', 'ledgerLines', 'costSplits', 'timesheetCovers', 'workOrderLinks', 'workOrders'];
const centreTables = ['workOrderLines', 'costProgress', 'timesheets', 'settlementVariances', 'workers', 'costCentres', 'costCentreGroups', 'costCentreGroupMembers'];
const packageTables = ['packages', 'packageOrders', 'packageSalesLines', 'packageCostLines', 'subcontractors'];

/** A financials export holding only the rows given, every other table empty. */
export function keptFinancialsWith(rows: Partial<FinancialsExport>): FinancialsExport {
	const empty = Object.fromEntries([...costTables, ...centreTables, ...packageTables].map((table) => [table, []]));
	return { ...empty, projectId: keptFinancialsProject, ...rows } as FinancialsExport;
}
